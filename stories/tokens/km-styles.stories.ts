// The style and mode attributes resolve to the nearest ancestor, in a real browser.
// Each case sets its own data-style and data-mode, so the story checks the same thing in
// every story-test project, whatever style and mode the toolbar puts on <html>.
import { html } from "@karinmelissa/config/html";
import { expect } from "storybook/test";

const box =
  "padding: 12px 16px; margin-block: 8px; background: var(--ds-color-surface); " +
  "color: var(--ds-color-text-primary); border: var(--ds-border-width) solid var(--ds-color-border); " +
  "border-radius: var(--ds-radius-container); font: var(--ds-type-body-weight) var(--ds-type-body-size)/var(--ds-type-body-line-height) var(--ds-type-body-family);";

const stripe = "height: 6px; background: var(--ds-stripe-signature);";

/** Computed colour of `prop` on the element with data-case="id". */
const computed = (
  canvas: HTMLElement,
  id: string,
  prop: "backgroundColor" | "backgroundImage" | "borderTopLeftRadius",
) => {
  const el = canvas.querySelector<HTMLElement>(`[data-case="${id}"]`);
  if (!el) throw new globalThis.Error(`case ${id} is not in the story`);
  return getComputedStyle(el)[prop];
};

export default {
  title: "Tokens/KM styles",
  parameters: { layout: "padded" },
};

export const NearestStyleAndMode = {
  render: () => html`
    <div>
      <div data-style="groovy" data-mode="light">
        <div data-case="groovy-light" style=${box}>Groovy, light</div>
        <div data-mode="dark">
          <div data-case="groovy-nested-dark" style=${box}>Groovy, dark inside light</div>
        </div>
        <div data-case="groovy-stripe" style=${stripe}></div>
      </div>
      <div data-style="terminal" data-mode="dark">
        <section data-style="tech">
          <div data-case="tech-in-dark-terminal" style=${box}>
            Tech inside dark Terminal: Tech, dark
          </div>
        </section>
      </div>
      <div data-style="tech" data-mode="dark">
        <div data-mode="light">
          <div data-case="tech-nested-light" style=${box}>Tech, light inside dark</div>
        </div>
        <div data-case="tech-dark-stripe" style=${stripe}></div>
      </div>
      <div data-style="andalusian" data-mode="light">
        <div data-case="andalusian-light" style=${box}>Andalusian, light</div>
      </div>
    </div>
  `,
  play: async ({ canvasElement, step }) => {
    await step("the nearest data-style wins and data-mode is inherited", async () => {
      await expect(computed(canvasElement, "groovy-light", "backgroundColor")).toBe(
        "rgb(244, 235, 221)",
      );
      await expect(computed(canvasElement, "tech-in-dark-terminal", "backgroundColor")).toBe(
        "rgb(32, 36, 42)",
      );
      await expect(computed(canvasElement, "andalusian-light", "backgroundColor")).toBe(
        "rgb(246, 242, 234)",
      );
    });
    await step("the nearest data-mode wins", async () => {
      await expect(computed(canvasElement, "groovy-nested-dark", "backgroundColor")).toBe(
        "rgb(27, 26, 36)",
      );
      await expect(computed(canvasElement, "tech-nested-light", "backgroundColor")).toBe(
        "rgb(245, 246, 244)",
      );
    });
    await step("the shape follows the style", async () => {
      await expect(computed(canvasElement, "groovy-light", "borderTopLeftRadius")).toBe("20px");
      await expect(computed(canvasElement, "andalusian-light", "borderTopLeftRadius")).toBe("0px");
    });
    await step("the stripe takes the accents of its style and mode", async () => {
      await expect(computed(canvasElement, "groovy-stripe", "backgroundImage")).toContain(
        "rgb(226, 88, 43)",
      );
      // Tech dark accent-1 #7FA6BA, not the light #3E5C6B
      await expect(computed(canvasElement, "tech-dark-stripe", "backgroundImage")).toContain(
        "rgb(127, 166, 186)",
      );
    });
  },
};
