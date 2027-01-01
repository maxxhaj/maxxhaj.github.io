# Night shift

The design system for maxxhaj's site and GitHub profile.

**The idea:** the page starts at midnight and ends in the morning. My laptop sleeps, my work doesn't. The slant, the gloss and the stripes all come from the MAXX car.

## Color

| Name | Hex | Use | Text on it |
| --- | --- | --- | --- |
| Midnight | `#0F1540` | Hero and work sections | White, `#D5DCFA` for body |
| Glass | `#2B3C9C` | Panels at night | White |
| Underbody | `#7A0A30` | One dark panel | White |
| Deep paint | `#D9142F` | Red panels with white text | White |
| Paint | `#FF2436` | Logo and the one big statement | Tyre only |
| Sunrise | `#FFB45E` | Open source section | Tyre |
| Reflection | `#54E6DA` | Focus ring, one small spark, one panel | Tyre |
| Morning | `#E9EDF4` | Last third of the page | Tyre |
| Moon | `#FFE9B4` | The moon. Only the moon. | None |
| Tyre | `#0E0E14` | Text and the solid button | White |

Sections go in this order and never backwards: Midnight, Paint, Sunrise, Morning.

## Type

- **Anybody** for headlines: italic, weight 850, width 130%, tracking -0.025em.
- **Instrument Sans** for everything else: 400 to 700.
- Hero 124, section 72, project 44 to 66, lead 20, body 18. Body lines stay under 36em.
- Sentence case everywhere. No all-caps labels.

## Shape

- Two panels share one slanted gap: 52px lean, 10px wide, like the gap between the M and the A.
- Square corners. No shadows, no gradients. The only gloss on the page is the car.
- Tags and stripes lean -12 degrees.
- A 5px line is the road. The car always sits on one.

## Spacing

10 between panels, 24 between text blocks, 36 inside panels, 64 page margin, 96 between sections.

## Logo

- `car-night.svg` on Midnight, `car-day.svg` on light.
- `mark-white.svg` or `mark-ink.svg` below 200px wide.
- Never put the car on a red background.

## Motion

The car rolls in once (900ms) and parks. Nothing else moves by itself. With reduced motion on, it's already parked.

## Voice

Like explaining it to a friend at 2am. Say what the thing does, then stop.

- Yes: "Wi-Fi drops, nothing dies."
- No: "Leveraging resilient session persistence."

## Don't

- No beige, no fancy serif, no terminal costume.
- No card grid with matching rounded corners.
- No more than one solid button per screen.
