# html2rss text and link tokens

This file owns the derived colours that BRAND.md leaves open: the orange used for text, links and focus. Brand colours (tile orange, deep orange, ink, paper) live in [BRAND.md](BRAND.md) and are not repeated here. The docs site CSS (`src/styles/custom.css`) mirrors these values; change them here first.

| Token                               | Light mode                 | Dark mode                  |
| ----------------------------------- | -------------------------- | -------------------------- |
| Accent, text, links, filled buttons | `#B84C00`                  | `#FF8800`                  |
| Accent hover                        | `#963D00`                  | `#FFA033`                  |
| Text on a filled accent             | `#FFFFFF`                  | `#000000`                  |
| Accent tint (backgrounds)           | `#FFE8D6`                  | `#3D2000`                  |
| Focus ring                          | `#B84C00`, 2px, offset 2px | `#FF8800`, 2px, offset 2px |

## Measured contrast (WCAG 2.x)

| Pair                                         | Ratio  |
| -------------------------------------------- | ------ |
| `#B84C00` on white `#FFFFFF`                 | 5.16:1 |
| `#B84C00` on Starlight light panel `#F5F6F8` | 4.77:1 |
| `#963D00` on white                           | 7.08:1 |
| White on `#B84C00`                           | 5.16:1 |
| `#FF8800` on dark background `#17181C`       | 7.41:1 |
| `#FFA033` on `#17181C`                       | 8.72:1 |
| Black on `#FF8800`                           | 8.77:1 |

`#FF8800` and `#E67700` do not reach 4.5:1 on white (2.39:1 and 3.0:1). Use them for fills and the mark only, never for light-mode text or links.
