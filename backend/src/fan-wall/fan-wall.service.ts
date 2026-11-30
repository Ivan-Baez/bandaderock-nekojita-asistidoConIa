import { Injectable } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
} from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';

import type { CreateMessageDto } from './dto/create-message.dto';

@Injectable()
export class FanWallService {
  private readonly docClient: DynamoDBDocumentClient;

  private readonly tableName =
    process.env.FAN_WALL_TABLE || 'NekojitaFanWall';

  constructor() {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1',
    });

    this.docClient = DynamoDBDocumentClient.from(client);
  }

  // Crear mensaje en la tabla DynamoDB
  async create(dto: CreateMessageDto) {
    const newMessage = {
      id: randomUUID(),
      author: dto.author,
      message: dto.message,
      x: dto.x ?? 50,
      y: dto.y ?? 50,
      rotation: dto.rotation ?? 0,
      color: dto.color ?? 'bg-[#ff003c] text-white',
      createdAt: new Date().toISOString(),
    };

    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: newMessage,
      }),
    );

    return newMessage;
  }

  // Obtener todos los mensajes de DynamoDB
  async findAll() {
    const response = await this.docClient.send(
      new ScanCommand({
        TableName: this.tableName,
      }),
    );

    const items = response.Items || [];

    // Ordenar por fecha descendente
    return items.sort(
      (a: any, b: any) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime(),
    );
  }
}