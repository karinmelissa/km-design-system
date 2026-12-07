import { c, useEffect, useRef, useState, type InferProps } from "atomico";
import { AvatarT } from "./Avatar.type";
import { avatarStyle } from "../css/avatar.style";

/** First letters of the first and last words, uppercased ("Ana Ruiz" → "AR"). */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "";
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Photo or initials of a person, in a circle (KM: the only shape for people). Without
 * `src`, or when the image fails to load, the initials of `name` show on surface-sunken.
 * An optional status adds a small square at the bottom right. The avatar is one image
 * (`role="img"`) named by `name` and, when set, the status label.
 *
 * @cssprop --ds-avatar--background - Behind the initials (default: --ds-color-surface-sunken)
 * @cssprop --ds-avatar--color - Initials (default: --ds-color-text-primary)
 * @cssprop --ds-avatar--ring-color - Border around the status mark (default: --ds-color-surface)
 */
function AvatarView({ name, src, status, availableLabel, awayLabel }: InferProps<typeof AvatarT>) {
  const [failed, setFailed] = useState(false);

  // a new photo gets a new chance
  useEffect(() => setFailed(false), [src]);

  // a photo that fails to load falls back to the initials
  const photoRef = useRef<HTMLImageElement>();
  useEffect(() => {
    const photo = photoRef.current;
    if (!photo) return;
    const onError = () => setFailed(true);
    photo.addEventListener("error", onError);
    return () => photo.removeEventListener("error", onError);
  });

  const statusLabel =
    status === "available"
      ? availableLabel || AvatarT.availableLabel.value()
      : status === "away"
        ? awayLabel || AvatarT.awayLabel.value()
        : "";
  const label = [name, statusLabel].filter(Boolean).join(", ");
  const showPhoto = Boolean(src) && !failed;

  return (
    <host shadowDom>
      <span className="ds-avatar" part="base" role="img" aria-label={label || undefined}>
        {showPhoto ? (
          <img className="ds-avatar-photo" part="photo" src={src} alt="" ref={photoRef} />
        ) : (
          <span className="ds-avatar-initials" aria-hidden="true">
            {initialsOf(name ?? "")}
          </span>
        )}
        {status && <span className="ds-avatar-status" part="status"></span>}
      </span>
    </host>
  );
}

export const Avatar = c(AvatarView, { props: AvatarT, styles: [avatarStyle] });
