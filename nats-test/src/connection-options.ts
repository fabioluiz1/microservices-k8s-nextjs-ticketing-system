import { NatsConnection } from "nats"

export const connectionOptions = {
  servers: 'localhost:4222',
  pingInterval: 5000,
  timeout: 10000,
  maxPingOut: 2,
}

export function registerCloseEvents(nc: NatsConnection) {
  process.on('SIGINT', () => {
    console.log('Received SIGINT, closing connection...')
    nc.close()
  })
  process.on('SIGTERM', () => {
    console.log('Received SIGTERM, closing connection...')
    nc.close()
  })
}