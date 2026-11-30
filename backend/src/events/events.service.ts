import { Injectable, NotFoundException } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  ScanCommand,
  GetCommand,
  DeleteCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';

import type { CreateEventDto } from './dto/create-event.dto';

@Injectable()
export class EventsService {
  private readonly docClient: DynamoDBDocumentClient;

  private readonly tableName =
    process.env.EVENTS_TABLE || 'NekojitaEvents';

  constructor() {
    const client = new DynamoDBClient({
      region: process.env.AWS_REGION || 'us-east-1',
    });

    this.docClient = DynamoDBDocumentClient.from(client);
  }

  // 1. CREAR UN RECITAL / CARRUSEL
  async create(dto: CreateEventDto, createdById: string) {
    const imagesToSave: string[] =
      dto.imageUrls && dto.imageUrls.length > 0
        ? dto.imageUrls
        : dto.imageUrl
          ? [dto.imageUrl]
          : [];

    const newEvent = {
      id: randomUUID(),
      eventName: dto.eventName,
      eventDate: new Date(dto.eventDate).toISOString(),
      message: dto.message || null,
      imageUrl: imagesToSave[0] || null,
      imageUrls: imagesToSave,
      createdById,
      createdAt: new Date().toISOString(),
    };

    await this.docClient.send(
      new PutCommand({
        TableName: this.tableName,
        Item: newEvent,
      }),
    );

    return newEvent;
  }

  // 2. OBTENER TODOS LOS RECITALES (Ordenados por fecha)
  async findAll() {
    const response = await this.docClient.send(
      new ScanCommand({
        TableName: this.tableName,
      }),
    );

    const events = (response.Items || []) as any[];

    // Ordenar de forma ascendente por eventDate
    return events.sort(
      (a, b) =>
        new Date(a.eventDate).getTime() -
        new Date(b.eventDate).getTime(),
    );
  }

  // 3. ELIMINAR UN RECITAL POR ID
  async remove(id: string) {
    const getCommand = new GetCommand({
      TableName: this.tableName,
      Key: { id },
    });

    const { Item } = await this.docClient.send(getCommand);

    if (!Item) {
      throw new NotFoundException('Evento no encontrado');
    }

    await this.docClient.send(
      new DeleteCommand({
        TableName: this.tableName,
        Key: { id },
      }),
    );

    return Item;
  }

  // 4. AGREGAR FOTOS A UN RECITAL EXISTENTE
  async addPhotos(id: string, newPhotoUrls: string[]) {
    const getCommand = new GetCommand({
      TableName: this.tableName,
      Key: { id },
    });

    const { Item } = await this.docClient.send(getCommand);

    if (!Item) {
      throw new NotFoundException('Evento no encontrado');
    }

    const currentUrls: string[] = Item.imageUrls || [];
    const updatedUrls = [...currentUrls, ...newPhotoUrls];

    await this.docClient.send(
      new UpdateCommand({
        TableName: this.tableName,
        Key: { id },
        UpdateExpression:
          'SET imageUrls = :urls, imageUrl = :firstUrl',
        ExpressionAttributeValues: {
          ':urls': updatedUrls,
          ':firstUrl': updatedUrls[0] || null,
        },
      }),
    );

    return {
      ...Item,
      imageUrl: updatedUrls[0] || null,
      imageUrls: updatedUrls,
    };
  }
}