import type * as CSS from 'csstype';
import { forwardRef, Fragment } from 'react';
import {
  Alpha,
  EditableInput,
  EditableInputHSLA,
  EditableInputRGBA,
  hexToHsva,
  type HsvaColor,
  hsvaToHex,
  hsvaToHexa,
  hsvaToRgbaString,
  Hue,
  Saturation,
  validHex,
  color as handleColor,
  Circle,
} from '@uiw/react-color';
import Github, { type GithubProps, GithubPlacement } from '@uiw/react-color-github';
import { useState } from 'react';
import Arrow from './Arrow';
import { EyeDropper, getIsEyeDropperSupported } from './EyeDropper';
import { Separator } from '@/components/ui/separator';

export const ColorPickerInputType = {
  HEXA: 'hexa',
  RGBA: 'rgba',
  HSLA: 'hsla',
} as const;

export interface ColorPickerProps extends Omit<GithubProps, 'colors'> {
  inputType?: (typeof ColorPickerInputType)[keyof typeof ColorPickerInputType];
  showEditableInput?: boolean;
  showEyeDropper?: boolean;
  showColorPreview?: boolean;
  showHue?: boolean;
  showAlpha?: boolean;
}

const CircleColors = [
  '#f44336',
  '#e91e63',
  '#9c27b0',
  '#673ab7',
  '#3f51b5',
  '#2196f3',
  '#03a9f4',
  '#00bcd4',
  '#009688',
  '#4caf50',
  '#8bc34a',
  '#cddc39',
  '#ffeb3b',
  '#ffc107',
];

const ColorPicker = forwardRef<HTMLDivElement, ColorPickerProps>((props, ref) => {
  const {
    prefixCls = 'w-color-chrome',
    className,
    style,
    color,
    showEditableInput = true,
    showEyeDropper = true,
    showColorPreview = true,
    showHue = true,
    showAlpha = true,
    inputType = ColorPickerInputType.RGBA,
    onChange,
    ...other
  } = props;
  const hsva = (typeof color === 'string' && validHex(color) ? hexToHsva(color) : color || { h: 0, s: 0, l: 0, a: 0 }) as HsvaColor;
  const handleChange = (hsv: HsvaColor) => onChange && onChange(handleColor(hsv));
  const [type, setType] = useState(inputType);
  const handleClick = () => {
    if (type === ColorPickerInputType.RGBA) {
      setType(ColorPickerInputType.HSLA);
    }
    if (type === ColorPickerInputType.HSLA) {
      setType(ColorPickerInputType.HEXA);
    }
    if (type === ColorPickerInputType.HEXA) {
      setType(ColorPickerInputType.RGBA);
    }
  };

  const labelStyle: CSS.Properties<string | number> = { paddingTop: 6 };
  const inputStyle: CSS.Properties<string | number> = { textAlign: 'center', paddingTop: 4, paddingBottom: 4 };
  const wrapperStyle: CSS.Properties<string | number> = {
    '--chrome-arrow-fill': '#333',
    '--chrome-arrow-background-color': '#e8e8e8',
    borderRadius: 0,
    flexDirection: 'column',
    width: 245,
    padding: 0,
    ...style,
  } as CSS.Properties<string | number>;

  const alphaStyle: CSS.Properties<string | number> = {
    '--chrome-alpha-box-shadow': 'rgb(0 0 0 / 25%) 0px 0px 1px inset',
    borderRadius: '50%',
    background: hsvaToRgbaString(hsva),
    boxShadow: 'var(--chrome-alpha-box-shadow)',
  } as CSS.Properties<string | number>;

  const handleClickColor = (hex: string) => {
    const result = hexToHsva(hex);
    handleChange({ ...result });
  };
  const styleSize = { height: 20, width: 20 };
  const pointerProps = {
    style: { ...styleSize },
    fillProps: { style: styleSize },
  };

  return (
    <Github
      ref={ref}
      color={hsva}
      style={wrapperStyle}
      colors={undefined}
      className={[prefixCls, className].filter(Boolean).join(' ')}
      placement={GithubPlacement.TopLeft}
      {...other}
      addonAfter={
        <Fragment>
          <Saturation
            hsva={hsva}
            style={{ width: '100%', height: 245, borderRadius: '8px' }}
            onChange={(newColor) => {
              handleChange({ ...hsva, ...newColor, a: hsva.a });
            }}
          />
          <div style={{ padding: '16px 12px 0 12px', display: 'flex', alignItems: 'center', gap: 16 }}>
            {getIsEyeDropperSupported() && showEyeDropper && <EyeDropper onPickColor={handleClickColor} />}
            {showColorPreview && (
              <Alpha
                width={28}
                height={28}
                hsva={hsva}
                radius={2}
                style={{
                  borderRadius: '50%',
                }}
                bgProps={{ style: { background: 'transparent' } }}
                innerProps={{
                  style: alphaStyle,
                }}
                pointer={() => <Fragment />}
              />
            )}
            <div style={{ flex: 1 }}>
              {showHue == true && (
                <Hue
                  hue={hsva.h}
                  style={{ width: '100%', height: 18, borderRadius: 18 }}
                  pointerProps={pointerProps}
                  bgProps={{
                    style: { borderRadius: 18 },
                  }}
                  onChange={(newHue) => {
                    handleChange({ ...hsva, ...newHue });
                  }}
                />
              )}
              {showAlpha == true && (
                <Alpha
                  hsva={hsva}
                  style={{ marginTop: 6, width: '100%', height: 18, borderRadius: 18 }}
                  pointerProps={pointerProps}
                  bgProps={{
                    style: { borderRadius: 18 },
                  }}
                  onChange={(newAlpha) => {
                    handleChange({ ...hsva, ...newAlpha });
                  }}
                />
              )}
            </div>
          </div>
          {showEditableInput && (
            <div style={{ display: 'flex', alignItems: 'flex-start', padding: '16px 12px 0 12px', userSelect: 'none' }}>
              <div style={{ flex: 1 }}>
                {type == ColorPickerInputType.RGBA && (
                  <EditableInputRGBA
                    hsva={hsva}
                    rProps={{ labelStyle, inputStyle }}
                    gProps={{ labelStyle, inputStyle }}
                    bProps={{ labelStyle, inputStyle }}
                    aProps={showAlpha == false ? false : { labelStyle, inputStyle }}
                    onChange={(reColor) => handleChange(reColor.hsva)}
                  />
                )}
                {type === ColorPickerInputType.HEXA && (
                  <EditableInput
                    label="HEX"
                    labelStyle={labelStyle}
                    inputStyle={inputStyle}
                    value={hsva.a > 0 && hsva.a < 1 ? hsvaToHexa(hsva).toLocaleUpperCase() : hsvaToHex(hsva).toLocaleUpperCase()}
                    onChange={(_, value) => {
                      if (typeof value === 'string') {
                        handleChange(hexToHsva(/^#/.test(value) ? value : `#${value}`));
                      }
                    }}
                  />
                )}
                {type === ColorPickerInputType.HSLA && (
                  <EditableInputHSLA
                    hsva={hsva}
                    hProps={{ labelStyle, inputStyle }}
                    sProps={{ labelStyle, inputStyle }}
                    lProps={{ labelStyle, inputStyle }}
                    aProps={showAlpha == false ? false : { labelStyle, inputStyle }}
                    onChange={(reColor) => handleChange(reColor.hsva)}
                  />
                )}
              </div>
              <Arrow onClick={handleClick} />
            </div>
          )}
          <Separator orientation="horizontal" className="my-2" />
          <Circle
            colors={CircleColors}
            color={hsva}
            style={{ gap: 8 }}
            pointProps={{
              style: {
                width: 15,
                height: 15,
                borderRadius: 4,
              },
            }}
            onChange={(reColor) => handleChange(reColor.hsva)}
          />
        </Fragment>
      }
      rectRender={() => <Fragment />}
    />
  );
});

ColorPicker.displayName = 'ColorPicker';

export default ColorPicker;
