import { getHoroscopeBySign, HoroscopeData } from "../config/horoscopeConfig";

export const getHoroscope = async (
  sign: string,
  day: string
): Promise<{ data: { horoscope_data: string } }> => {
  try {
    await new Promise((resolve) => setTimeout(resolve, 500));

    const horoscopeData = getHoroscopeBySign(sign);

    if (!horoscopeData) {
      throw new Error(`Horoscope not found for sign: ${sign}`);
    }

    return {
      data: {
        horoscope_data: horoscopeData.horoscope,
      },
    };
  } catch (error) {
    console.error("Error fetching horoscope:", error);
    throw error;
  }
};


export const getFullHoroscopeData = (sign: string): HoroscopeData | null => {
  return getHoroscopeBySign(sign);
};
