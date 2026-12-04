import { forwardRef } from "react";
import type {
  ComponentPropsWithoutRef,
  ForwardRefExoticComponent,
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

export function createIcon(name: string, path: string): IconComponent {
  const Icon = forwardRef<SVGSVGElement, IconProps>(
    ({ size = "1em", ...props }, ref) => {
      const hasLabel = Boolean(props["aria-label"] || props["aria-labelledby"]);

      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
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
    },
  );

  Icon.displayName = name;
  return Icon;
}
