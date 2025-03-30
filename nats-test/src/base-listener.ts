import { AckPolicy, connect, JsMsg } from 'nats'
import { connectionOptions } from './connection-options'
import { Subjects } from './subjects'

interface Event {
  subject: Subjects
  data: any
}

export abstract class Listener<T extends Event> {
  abstract name: string
  abstract subject: T['subject']
  abstract onMessage(data: T['data'], msg: JsMsg): void

  private async createClient(optionsOverride: any = {}) {
    return connect({
      ...connectionOptions,
      name: `${this.name}-listener`,
      ...optionsOverride
    })
  }

  async listen(optionsOverride: any = {}) {
    const { onMessage } = this

    const consumer = await this.getConsumer(optionsOverride)
    consumer.consume({
      callback(msg) {
        const { subject, seq } = msg
        const json = msg.json()
        console.log('Received', { seq, subject, json })
        onMessage(json, msg)
      }
    })
    console.log('Started processing messages...')
  }

  private async getConsumer(optionsOverride: any) {
    const client = await this.createClient(optionsOverride)
    const { name, subject } = this
    const filterSubjects = [subject]

    let consumer
    const js = client.jetstream()
    const durable_name = `${name}-events`
    try {
      console.log('Retrieving consumer:', { name, durable_name })
      consumer = await js.consumers.get(name, { filterSubjects })
      // console.log('Retrieved', { consumer })
    } catch (err) {
      console.log('Creating:', { name, durable_name })
      const jsm = await client.jetstreamManager()
      const consumerInfo = await jsm.consumers.add(name, {
        durable_name,
        ack_policy: AckPolicy.Explicit,
      })
      console.log('Created:', { consumerInfo })
      consumer = await js.consumers.get(name, { filterSubjects })
    }
    return consumer
  }
}