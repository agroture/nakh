import type { MessageForm } from '@chat/generics';

export function syncFilesToForm(form: MessageForm, files: File[]) {
  const dt = new DataTransfer();
  files.forEach(f => dt.items.add(f));
  form.setValue('files', dt.files);
}
