import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import {NgClass, NgForOf} from '@angular/common';
interface ChatContact {
  id: number;
  name: string;
  avatarUrl: string;
  subtitle: string;
  lastMessage: string;
  time: string;
}

interface ChatMessage {
  id: number;
  from: 'me' | 'them';
  text: string;
  time: string;
}

interface NewConnection {
  id: number;
  avatarUrl: string;
}
@Component({
  selector: 'app-chat-component',
  imports: [
    FormsModule,
    NgClass,
    NgForOf
  ],
  templateUrl: './chat-component.html',
  styleUrl: './chat-component.css',
})
export class ChatComponent {
  currentUser = {
    name: 'Paulo Alvarez Gutierrez',
    avatarUrl: 'assets/img/paulo.jpg',
  };


  activeContact: ChatContact = {
    id: 1,
    name: 'Anthonela',
    avatarUrl: 'assets/img/anthonela-avatar.png',
    subtitle: 'CafeLover desde el 2018 · Le gustan las cafeterías con temática ochentera',
    lastMessage: 'Perfecto Anthonela, nos encontramos ese día, ten buenas tardes!',
    time: '16:40'
  };


  newConnections: NewConnection[] = [
    { id: 1, avatarUrl: 'assets/img/conexiones.png' },
    { id: 2, avatarUrl: 'assets/img/conexiones.png' },
    { id: 3, avatarUrl: 'assets/img/conexiones.png' },
    { id: 4, avatarUrl: 'assets/img/conexiones.png' }
  ];


  recentChats: ChatContact[] = [
    {
      id: 1,
      name: 'Lucero',
      avatarUrl: 'assets/img/Lucero.png',
      subtitle: '',
      lastMessage: 'Hola',
      time: '12:00'
    },
    {
      id: 2,
      name: 'Marcelo',
      avatarUrl: 'assets/img/marcelo.png',
      subtitle: '',
      lastMessage: 'Oh, en serio',
      time: '13:00'
    },
    {
      id: 3,
      name: 'Fabiana',
      avatarUrl: 'assets/img/fabiana.png',
      subtitle: '',
      lastMessage: 'Hay una cafetería...',
      time: '9:00'
    }
  ];

  messages: ChatMessage[] = [
    {
      id: 1,
      from: 'me',
      time: '16:30',
      text: 'Hola un gusto Anthonela, ¿cómo te encuentras? Vamos seguido a la misma cafetería'
    },
    {
      id: 2,
      from: 'them',
      time: '16:32',
      text: 'Hola Paulo, todo bien gracias, ¡sí que bien! Yo voy los días jueves en la noche y me gusta el café amargo'
    },
    {
      id: 3,
      from: 'me',
      time: '16:34',
      text: 'Qué suerte entonces, yo también estaré visitando la cafetería ese día, me gustaría invitarte y charlar.'
    },
    {
      id: 4,
      from: 'them',
      time: '16:37',
      text: 'Claro Paulo, yo encantada de compartir mi cafetería favorita con una nueva amistad'
    },
    {
      id: 5,
      from: 'me',
      time: '16:40',
      text: 'Perfecto Anthonela, nos encontramos ese día, ¡ten buenas tardes!'
    }
  ];


  draftMessage = '';

  openChat(chat: ChatContact): void {
    this.activeContact = {
      ...this.activeContact,
      name: chat.name,
      avatarUrl: chat.avatarUrl,
      lastMessage: chat.lastMessage,
      time: chat.time
    };
  }

  sendMessage(): void {
    const trimmed = this.draftMessage.trim();
    if (!trimmed) {
      return;
    }

    const newId = this.messages.length
      ? Math.max(...this.messages.map(m => m.id)) + 1
      : 1;

    this.messages.push({
      id: newId,
      from: 'me',
      time: 'Ahora',
      text: trimmed
    });


    this.activeContact = {
      ...this.activeContact,
      lastMessage: trimmed,
      time: 'Ahora'
    };

    this.draftMessage = '';
  }

  goBack(): void {
    history.back();
  }

  goHome(): void {
    // Navega a la ruta principal
    window.location.href = '/';
  }
}
