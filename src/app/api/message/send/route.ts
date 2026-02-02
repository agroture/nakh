import { createMessageWithAttachments } from '@api/(modules)/services';

export async function POST(req: Request) {
  const formData = await req.formData();

  const content = formData.get('content') as string;
  const sender = formData.get('sender') as string;
  const topicId = Number(formData.get('topicId'));
  const files = formData.getAll('files') as File[];
  const replyId = formData.get('replyId') as string;

  if (!content || !sender || !topicId) {
    return new Response('Invalid payload', { status: 400 });
  }

  const message = await createMessageWithAttachments({
    sender,
    content,
    topicId,
    files,
    replyId: replyId != undefined ? Number(replyId) : null,
  });

  return Response.json({ id: message.id });
}
