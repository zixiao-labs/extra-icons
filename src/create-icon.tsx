import { forwardRef } from "react";
import type {
  ComponentPropsWithoutRef,
  ForwardedRef,
  ForwardRefExoticComponent,
  ReactElement,
  RefAttributes,
} from "react";

export type IconProps = Omit<
  ComponentPropsWithoutRef<"svg">,
  "children" | "dangerouslySetInnerHTML"
> & {
  size?: number | string;
};

export type IconComponent = ForwardRefExoticComponent<
  IconProps & RefAttributes<SVGSVGElement>
>;

export function renderIcon(
  path: string,
  { size = "1em", ...props }: IconProps,
  ref: ForwardedRef<SVGSVGElement>,
  viewBox = "0 0 64 64",
): ReactElement {
  const hasLabel = Boolean(props["aria-label"] || props["aria-labelledby"]);

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size}
      height={size}
      fill="currentColor"
      focusable="false"
      role={hasLabel ? "img" : undefined}
      aria-hidden={hasLabel ? undefined : true}
      {...props}
      ref={ref}
    >
      <path d={path} />
    </svg>
  );
}

export function createIcon(name: string, path: string, viewBox?: string): IconComponent {
  const Icon = forwardRef<SVGSVGElement, IconProps>(
    (props, ref) => renderIcon(path, props, ref, viewBox),
  );

  Icon.displayName = name;
  return Icon;
}
