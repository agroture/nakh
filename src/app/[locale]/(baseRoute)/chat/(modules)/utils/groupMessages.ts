import type { AllMessageDTO } from '@chat/generics';

export interface MessageGroup {
  sender: string;
  messages: AllMessageDTO;
  direction: string;
}

export function groupMessages(messages: AllMessageDTO): MessageGroup[] {
  if (!messages.length) return [];

  const grouped: MessageGroup[] = [];
  let currentGroup: MessageGroup = {
    sender: messages[0].sender,
    messages: [messages[0]],
    direction: messages[0].direction,
  };

  for (let i = 1; i < messages.length; i++) {
    const msg = messages[i];

    if (msg.sender === currentGroup.sender) {
      currentGroup.messages.push(msg);
    } else {
      grouped.push(currentGroup);

      currentGroup = {
        sender: msg.sender,
        messages: [msg],
        direction: msg.direction,
      };
    }
  }

  grouped.push(currentGroup);

  return grouped;
}
