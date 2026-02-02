import { Message, User } from '@api/(modules)/models';
import { validate } from '@api/(modules)/utils';

import { getMessagesBeforeSchema } from './schema';

export const POST = validate(
  getMessagesBeforeSchema,
  async (req, { beforeId, limit, topicId }) => {
    const authKey = req.headers.get('x-authenticated-user')!;

    const fetchBeforeResult = await Message.fetchBefore(
      beforeId as number,
      limit,
      topicId,
    );
    const selecteUser = await User.findByAuthKey(authKey);

    const translatedMassageData = fetchBeforeResult.messages.map(message => {
      return {
        ...message,
        direction: selecteUser?.name == message.sender ? 'rtl' : 'ltr',
      };
    });

    return Response.json({
      prevId: fetchBeforeResult.prevId,
      messages: translatedMassageData,
    });
  },
);
