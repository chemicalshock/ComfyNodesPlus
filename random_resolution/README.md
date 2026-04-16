# Random Resolution Node

A simple ComfyUI custom node that generates image resolutions based on multiples of a base unit (default: 512).

Supports fixed sizes, fully random sizes, and sensible ratio-based resolutions for portrait, landscape, and square images.

---

## Features

- Generate resolutions using **multiples of 512** (or any base unit)
- Supports:
  - Fixed resolution
  - Fully random width/height
  - Ratio-based random (recommended)
- Orientation control:
  - Any
  - Square
  - Portrait
  - Landscape
- Seed support for reproducible results

---

## Inputs

| Name | Description |
|------|-------------|
| mode | fixed, random, random_ratio |
| base_unit | Base resolution unit (default: 512) |
| min_steps | Minimum multiplier |
| max_steps | Maximum multiplier |
| fixed_width_steps | Width steps (fixed mode only) |
| fixed_height_steps | Height steps (fixed mode only) |
| orientation | any, square, portrait, landscape |
| ratio_mode | free, common, vertical_common, horizontal_common |
| randomise_orientation | Randomly flip width/height |
| seed | Random seed |

---

## Outputs

| Name | Description |
|------|-------------|
| width | Output width |
| height | Output height |
| resolution | String format (e.g. "1024 x 1024") |

---

## Modes Explained

### Fixed
Uses exact step values.

Example:
2 x 4 → 1024 x 2048

---

### Random
Width and height are chosen independently.

Examples:
512 x 1024  
1536 x 512  
2048 x 2048  

---

### Random Ratio (Recommended)
Chooses from sensible, commonly used resolutions.

Examples:
512 x 512  
1024 x 1536  
2048 x 1024  

Avoids awkward or unusable aspect ratios.

---

## Example

With:
- base_unit = 512
- min_steps = 1
- max_steps = 4

Possible outputs:
512 x 512  
512 x 1024  
1024 x 1024  
1536 x 2048  
2048 x 1024  

---

## Notes

- Uses multiples of the base unit, not mathematical powers
- Designed for compatibility with most diffusion models
- random_ratio mode is recommended for best results

---

## Future Ideas

- Max pixel limit
- Divisibility control (e.g. 64/128 alignment)
- Direct latent output node
- Aspect ratio labels

---

## License

MIT