import { UserStatusInfo } from './UsersStatusInfo';

export function NavIcons() {
  return (
    <div className="flex items-center gap-1">
      <UserStatusInfo />
    </div>
  );
}

// <div
//   className={cn(
//     'rounded-full p-2',
//     isEdit && 'from-sail-200 to-sail-400 bg-linear-to-bl',
//   )}
//   onClick={onEditEnabled}
// >
//   <Icon name="PencilEdit" size={'lg'} />
// </div>
