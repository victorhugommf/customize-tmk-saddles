import { useEffect, useRef } from 'react';
import { useSaddleForm } from '../store/useSaddleForm';
import type { SaddleBuild, SeatStyle, AccessoryItem } from '../types/saddle';

const BUILD_PRICES: Partial<Record<SaddleBuild, number>> = {
  'Full Leather': 2399,
  'Hybrid': 1799,
  'Full Neoprene': 1500,
};

const SEAT_PRICES: Partial<Record<SeatStyle, number>> = {
  'Inlay': 50,
};

const ACCESSORY_PRICES: Partial<Record<AccessoryItem, number>> = {
  'Hoof Pick Holder': 15,
  'Hoof Pick Holder on Skirt': 15,
  'Rig Guard': 25,
  'Full Back Cinch': 35,
  'Saddle String 4 or 6': 20,
  'Back Cinch Hole Only': 10,
};

function calcTotal(build?: SaddleBuild, seat?: SeatStyle, accessories: AccessoryItem[] = []): number {
  let total = 0;
  if (build) total += BUILD_PRICES[build] ?? 0;
  if (seat) total += SEAT_PRICES[seat] ?? 0;
  accessories.forEach((acc) => { total += ACCESSORY_PRICES[acc] ?? 0; });
  return total;
}

export function usePriceCalculator() {
  const formData = useSaddleForm((s) => s.formData);
  const updateFinish = useSaddleForm((s) => s.updateFinish);

  const build = formData.specs?.saddleBuild;
  const seat = formData.design?.seatStyle;
  const accList = formData.accessories?.accessoriesGroup ?? [];
  const accKey = accList.join(',');
  const depositPct = formData.finish?.depositPercent ?? 0;

  const priceRef = useRef(0);

  // Recalculate everything when build/seat/accessories/percentage changes
  useEffect(() => {
    const total = calcTotal(build, seat, accList);
    priceRef.current = total;
    const dep = Math.round(total * depositPct) / 100;
    const balance = Math.round((total - dep) * 100) / 100;
    updateFinish({ price: total, deposit: parseFloat(dep.toFixed(2)), balanceDue: parseFloat(balance.toFixed(2)) });
  }, [build, seat, accKey, depositPct]); // eslint-disable-line
}
