import { c, useEffect, useState, type InferProps } from "atomico";
import { LoaderT } from "./Loader.type";
import { loaderStyle } from "../css/loader.style";

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/**
 * Loading indicator made of the KM brand pieces. `bar`, `composition` and `console` are
 * indeterminate (`role="status"`, announced with `label`); `progress` is determinate
 * (`role="progressbar"` with its values). It shows after `delay` ms, and under
 * `prefers-reduced-motion` every animation stops and a static state shows.
 *
 * @cssprop --ds-loader--progress-width - Width of the progress bar (default: 200px)
 * @cssprop --ds-loader--progress-fill - Fill of the progress bar (default: --ds-color-action)
 * @cssprop --ds-loader--text-color - Console text and progress percentage (default: --ds-color-text-primary)
 */
function LoaderView({ variant, label, value, max, delay }: InferProps<typeof LoaderT>) {
  const [visible, setVisible] = useState(() => !(Number(delay) > 0));

  useEffect(() => {
    if (!(Number(delay) > 0)) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), Number(delay));
    return () => clearTimeout(timer);
  }, [delay]);

  const name = label || LoaderT.label.value();

  if (variant === "progress") {
    const total = Number(max) > 0 ? Number(max) : LoaderT.max.value();
    const now = clamp(Number(value) || 0, total);
    const percent = Math.round((now / total) * 100);
    return (
      <host shadowDom>
        {visible && (
          <div
            className="ds-loader ds-loader-progress"
            part="base"
            role="progressbar"
            aria-label={name}
            aria-valuemin="0"
            aria-valuemax={String(total)}
            aria-valuenow={String(now)}
          >
            <div className="ds-loader-track" style={`--_loader-value: ${percent}%`}>
              <div className="ds-loader-fill"></div>
            </div>
            <span className="ds-loader-percent" aria-hidden="true">
              {`${percent}%`}
            </span>
          </div>
        )}
      </host>
    );
  }

  // the status region exists from the start, so its text is announced when it appears
  return (
    <host shadowDom>
      <div className={`ds-loader ds-loader-${variant}`} part="base" role="status">
        {visible && variant === "console" && (
          <span className="ds-loader-console">
            <span className="ds-loader-prompt" aria-hidden="true">
              $
            </span>{" "}
            {name}
            <span className="ds-loader-spinner" aria-hidden="true"></span>
            <span className="ds-loader-cursor" aria-hidden="true"></span>
          </span>
        )}
        {visible && variant === "composition" && (
          <span className="ds-loader-pieces" aria-hidden="true">
            <span className="ds-loader-piece ds-loader-square"></span>
            <span className="ds-loader-piece ds-loader-sun"></span>
            <span className="ds-loader-piece ds-loader-quarter"></span>
            <span className="ds-loader-piece ds-loader-block"></span>
          </span>
        )}
        {visible && variant !== "console" && variant !== "composition" && (
          <span className="ds-loader-segments" aria-hidden="true">
            <span className="ds-loader-segment"></span>
            <span className="ds-loader-segment"></span>
            <span className="ds-loader-segment"></span>
          </span>
        )}
        {visible && variant !== "console" && <span className="ds-loader-label">{name}</span>}
      </div>
    </host>
  );
}

export const Loader = c(LoaderView, { props: LoaderT, styles: [loaderStyle] });
