import { Logger } from '@nestjs/common';
import { OnGatewayInit, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { Server } from 'http';
import type { WebSocket } from 'ws';

@WebSocketGateway({ tranports: ['websocket'], secure: false })
export class SocketGateway implements OnGatewayInit {
	private logger: Logger = new Logger('SocketEventsGatevay');
	private summyClient: number = 0;

	public afterInit(server: Server) {
		this.logger.log(`WebSocket Server Initialized total: ${this.summyClient}`);
	}

	handleConnection(client: WebSocket, ...args: any[]) {
		this.summyClient++;
		this.logger.log(`== Client conneted total: ${this.summyClient} == `);
	}

	handleDisconnect(client: WebSocket) {
		this.summyClient--;
		this.logger.log(`== Client disconneted  left total: ${this.summyClient} == `);
	}

	@SubscribeMessage('message')
	public handleMessage(client: WebSocket, payload: any): string {
		return 'Hello world!';
	}
}
