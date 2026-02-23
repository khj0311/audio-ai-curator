export type WidthDataType = { value: number | string; option: string };
export type HeightDataType = { value: number | string; option: string };

// Alignment
export type AlignHorizontalTypes = 'start' | 'center' | 'end';
export type AlignVerticalTypes = 'top' | 'middle' | 'bottom';
export type AlignmentType = { vertical: AlignVerticalTypes; horizontal: AlignHorizontalTypes };

// ================================================================================================

export type FontTypes = 'body' | 'head';
export type FontWeightTypes = 'bold' | 'medium' | 'regular' | 'light';
export type LineHeightModeTypes = 'auto' | 'manual';
export type LineHeightTypes = { mode: LineHeightModeTypes; value: number | null };

// Typography - Input Text
export type FontType = { type: 'body' | 'head'; size: number; weight: FontWeightTypes; lineHeight: LineHeightTypes; letterSpacing: string };
export type TextType = { value: string; order: number; color: FillType };
export type InputTextType = { text: TextType; highlight?: TextType };

// Typography
export type TypographyType = { font: FontType; inputText: InputTextType; alignment: AlignmentType };

// ================================================================================================

// Position - Rotation
export type RotationType = { rotate?: string };

// Position
export type PositionType = AlignmentType | RotationType;

// ================================================================================================

// Layout - Resizing
export type ResizingType = { resizing?: { width: string; height: string } };
// Layout
export type LayoutType = ResizingType;

// ================================================================================================

// Fill - Common
export type ColorType = { color: string; alpha: number };
// Fill - Solid
export type SolidFillType = ColorType | null;
// Fill - Gradient
export type GradientType = 'linear' | 'radial' | 'conic';
export type GradientStopType = ColorType & { position: number };
export type GradientFillType = { gradientType: GradientType; angle: number; stops: GradientStopType[] } | null;

// Fill
export type FillType = { type: 'solid' | 'gradient'; opacity: number; solid: SolidFillType; gradient: GradientFillType };

// ================================================================================================

// Appearance
export type AppearanceType = {
  opacity?: string;
  radius?: number[];
};

export type StyleSection = {
  position?: PositionType;
  layout?: LayoutType;
  typography?: TypographyType;
  fill?: FillType;
  // align?: AlignDataType;
  // width?: WidthDataType;
  // height?: HeightDataType;
};
