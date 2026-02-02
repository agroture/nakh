import { Message } from '@api/(modules)/models';

export async function POST(req: Request) {
  const formData = await req.formData();

  const id = Number(formData.get('id'));
  const content = formData.get('content') as string;
  const sender = formData.get('sender') as string;
  const topicId = Number(formData.get('topicId'));
  const timestamp = Number(formData.get('timestamp'));
  const replyId = formData.get('replyId') as string;

  if (!content || !sender || !topicId) {
    return new Response('Invalid payload', { status: 400 });
  }

  const message = new Message({
    id,
    sender,
    content,
    timestamp,
    topicId,
    replyId: replyId != undefined ? Number(replyId) : null,
  });

  await message.save();

  return Response.json({ id: message.id });
}
