import cv2
import numpy as np
from PIL import Image
import io

def preprocess_image_features(image_bytes: bytes, target_size=(128, 128)) -> np.ndarray:
    """
    Advanced Botanical Computer Vision Preprocessing Pipeline:
    Extracts 59 morphological, colorimetric, vegetation-index, and texture features:
    1. RGB channel means & std deviations (6)
    2. HSV channel means & std deviations (6)
    3. LAB channel means & std deviations (6)
    4. Foliage & health masks: foliage coverage ratio, healthy green ratio, chlorosis yellow ratio, necrosis brown ratio (4)
    5. Texture and structural features: Canny edge density, Laplacian variance (sharpness), Excess Green (ExG), Excess Red (ExR), Aspect Ratio (5)
    6. Spatial 4x4 quadrant grid features: mean green channel and mean Excess Green per tile (32)
    Total dimension = 59 features
    """
    image = Image.open(io.BytesIO(image_bytes)).convert('RGB')
    orig_w, orig_h = image.size
    aspect_ratio = float(orig_w) / float(orig_h if orig_h > 0 else 1)

    image_resized = image.resize(target_size)
    arr = np.array(image_resized, dtype=np.uint8)
    gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY)
    hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV)
    lab = cv2.cvtColor(arr, cv2.COLOR_RGB2LAB)

    rgb_f = arr.astype(np.float32) / 255.0
    hsv_f = hsv.astype(np.float32) / np.array([180.0, 255.0, 255.0], dtype=np.float32)
    lab_f = lab.astype(np.float32) / 255.0

    # 1. Channel Statistics
    rgb_mean = np.mean(rgb_f, axis=(0, 1))
    rgb_std  = np.std(rgb_f, axis=(0, 1))
    hsv_mean = np.mean(hsv_f, axis=(0, 1))
    hsv_std  = np.std(hsv_f, axis=(0, 1))
    lab_mean = np.mean(lab_f, axis=(0, 1))
    lab_std  = np.std(lab_f, axis=(0, 1))

    # 2. Foliage and Health Masks
    h, s, v = hsv[:, :, 0], hsv[:, :, 1], hsv[:, :, 2]
    foliage_mask = (h >= 18) & (h <= 95) & (s >= 25) & (v >= 30)
    fol_pixels = np.sum(foliage_mask)
    total_pixels = float(target_size[0] * target_size[1])
    foliage_ratio = fol_pixels / total_pixels

    if fol_pixels > 0:
        green_healthy_mask = (h >= 32) & (h <= 85) & (s >= 40)
        chlorosis_mask = (h >= 18) & (h < 32) & (s >= 40)
        necrosis_mask = ((h < 18) | (h > 165)) & (s >= 30) & (v < 180) & foliage_mask

        green_ratio = float(np.sum(green_healthy_mask)) / float(fol_pixels)
        chlorosis_ratio = float(np.sum(chlorosis_mask)) / float(fol_pixels)
        necrosis_ratio = float(np.sum(necrosis_mask)) / float(fol_pixels)
    else:
        green_ratio = 0.0
        chlorosis_ratio = 0.0
        necrosis_ratio = 0.0

    # 3. Botanical Texture & Sharpness
    lap = cv2.Laplacian(gray, cv2.CV_64F)
    lap_var = float(np.var(lap)) / 1000.0
    canny = cv2.Canny(gray, 60, 160)
    canny_density = float(np.mean(canny > 0))

    # 4. Color Excess Vegetation Indices
    exg = float(np.mean(2.0 * rgb_f[:, :, 1] - rgb_f[:, :, 0] - rgb_f[:, :, 2]))
    exr = float(np.mean(1.4 * rgb_f[:, :, 0] - rgb_f[:, :, 1]))

    # 5. Spatial Quadrant Grid (4x4 tiles x 2 channels = 32)
    grid_feats = []
    step_y = target_size[1] // 4
    step_x = target_size[0] // 4
    for i in range(4):
        for j in range(4):
            tile_g = rgb_f[i*step_y:(i+1)*step_y, j*step_x:(j+1)*step_x, 1]
            tile_exg = (2.0 * tile_g - 
                        rgb_f[i*step_y:(i+1)*step_y, j*step_x:(j+1)*step_x, 0] - 
                        rgb_f[i*step_y:(i+1)*step_y, j*step_x:(j+1)*step_x, 2])
            grid_feats.append(float(np.mean(tile_g)))
            grid_feats.append(float(np.mean(tile_exg)))

    features = np.concatenate([
        rgb_mean, rgb_std,        # 6
        hsv_mean, hsv_std,        # 6
        lab_mean, lab_std,        # 6
        [foliage_ratio, green_ratio, chlorosis_ratio, necrosis_ratio], # 4
        [canny_density, lap_var, exg, exr, aspect_ratio],             # 5
        grid_feats                # 32
    ]).astype(np.float32)

    return features
