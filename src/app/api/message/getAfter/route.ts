import { Message, User } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { getMessagesAfterSchema } from './schema';

export const POST = validate(
  getMessagesAfterSchema,
  async (req, { topicId, lastId }) => {
    const authKey = req.headers.get('x-authenticated-user')!;

    const messageData = await Message.fetchAfter(lastId, topicId);
    const selecteUser = await User.findByAuthKey(authKey);

    const translatedMassageData = messageData.map(message => {
      return {
        ...message,
        direction: selecteUser?.name == message.sender ? 'rtl' : 'ltr',
      };
    });

    return Response.json(translatedMassageData);
  },
);
