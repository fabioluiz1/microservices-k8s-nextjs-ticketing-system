import { AckPolicy, JsMsg, NatsConnection } from 'nats'
import { Event } from './base-event'

export abstract class Listener<T extends Event> {
  private readonly client: NatsConnection

  abstract name: string
  abstract subject: T['subject']
  abstract onMessage(data: T['data'], msg: JsMsg): void

  constructor(client: NatsConnection) {
    this.client = client
  }

  async listen() {
    const { client, name, onMessage } = this

    const js = client.jetstream()
    const stream = await js.streams.get(name)
    const test = await stream.getConsumer()
    test.consume({
      callback(msg: JsMsg) {
        const { subject, seq } = msg
        const json = msg.json()
        console.log('Received', { seq, subject, json })
        onMessage(json, msg)
      }
    })
    console.log('Started processing messages...')
  }
}
