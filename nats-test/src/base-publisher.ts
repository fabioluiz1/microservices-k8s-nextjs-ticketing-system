import { Event } from './base-event'

export abstract class Publisher<T extends Event> {
  abstract subject: T['subject']

  publish(data: T['data']) {
    console.log('Published', { subject: this.subject, data })
  }
}