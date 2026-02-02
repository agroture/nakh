export interface TransformBackIcon {
  isTransformed: boolean;
  transformedIcon: React.ReactNode;
  transformedAction: (callBack?: () => void) => void;
}
