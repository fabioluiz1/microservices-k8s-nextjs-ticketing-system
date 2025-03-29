import { connect } from 'nats'

async function run() {
  const nc = await connect({ servers: 'localhost:4222' })

  const stream = 'ticket';

  // add a new durable consumer
  // const jsm = await nc.jetstreamManager()
  // const consumerInfo = await jsm.consumers.add(stream, {
  //   durable_name: "me",
  //   ack_policy: AckPolicy.Explicit,
  // });
  // console.log('Created:', { consumerInfo });

  const js = nc.jetstream()
  const consumer = await js.consumers.get(stream)

  // Get the consumer and process messages
  consumer.consume({
    callback(msg) {
      console.log(
        'Received message on subject',
        msg.subject, msg.seq, msg.json()
      )
    }
  })

  console.log('Started processing messages...')
}

console.clear()
run().catch(console.error)
