export interface HoroscopeData {
  sign: string;
  horoscope: string;
  luckyNumbers: number[];
  luckyColor: string;
  compatibility: string;
}

export const todaysHoroscopes: Record<string, HoroscopeData> = {
  aries: {
    sign: "Aries",
    horoscope: "Today brings a surge of energy and determination. Your natural leadership qualities will shine, and others will look to you for guidance. Trust your instincts and don't be afraid to take the initiative. A new opportunity may present itself that requires your bold approach.",
    luckyNumbers: [7, 14, 21, 28],
    luckyColor: "Red",
    compatibility: "Leo, Sagittarius"
  },
  taurus: {
    sign: "Taurus",
    horoscope: "A day of stability and growth awaits you. Your practical nature will help you make sound decisions, especially regarding finances or long-term plans. Take time to appreciate the simple pleasures in life. A conversation with a close friend may bring valuable insights.",
    luckyNumbers: [4, 13, 22, 31],
    luckyColor: "Green",
    compatibility: "Virgo, Capricorn"
  },
  gemini: {
    sign: "Gemini",
    horoscope: "Your communication skills are at their peak today. This is an excellent time for networking, writing, or any form of self-expression. You may receive important news or have meaningful conversations that open new doors. Stay curious and open to learning something new.",
    luckyNumbers: [5, 14, 23, 32],
    luckyColor: "Yellow",
    compatibility: "Libra, Aquarius"
  },
  cancer: {
    sign: "Cancer",
    horoscope: "Your intuition is particularly strong today. Trust your gut feelings, especially in personal relationships. This is a good time to focus on home and family matters. A creative project may bring you joy and satisfaction. Don't be afraid to show your caring nature.",
    luckyNumbers: [2, 11, 20, 29],
    luckyColor: "Silver",
    compatibility: "Scorpio, Pisces"
  },
  leo: {
    sign: "Leo",
    horoscope: "Today is your day to shine! Your natural charisma and creativity are at their peak. Others will be drawn to your positive energy. This is an excellent time for any creative endeavors or public appearances. Your generosity will be appreciated by those around you.",
    luckyNumbers: [1, 10, 19, 28],
    luckyColor: "Gold",
    compatibility: "Aries, Sagittarius"
  },
  virgo: {
    sign: "Virgo",
    horoscope: "Your attention to detail will serve you well today. This is an excellent time for organizing, planning, or tackling tasks that require precision. A health-related decision may need your careful consideration. Your analytical mind will help you solve complex problems.",
    luckyNumbers: [6, 15, 24, 33],
    luckyColor: "Navy Blue",
    compatibility: "Taurus, Capricorn"
  },
  libra: {
    sign: "Libra",
    horoscope: "Balance and harmony are the themes of your day. You'll find yourself mediating conflicts and bringing peace to tense situations. This is an excellent time for partnerships and collaborations. Your diplomatic skills will be highly valued by others.",
    luckyNumbers: [7, 16, 25, 34],
    luckyColor: "Pink",
    compatibility: "Gemini, Aquarius"
  },
  scorpio: {
    sign: "Scorpio",
    horoscope: "Your intensity and passion are heightened today. This is a powerful time for transformation and deep emotional connections. Trust your instincts and don't be afraid to dive deep into matters that truly matter to you. A secret may be revealed that changes your perspective.",
    luckyNumbers: [8, 17, 26, 35],
    luckyColor: "Deep Red",
    compatibility: "Cancer, Pisces"
  },
  sagittarius: {
    sign: "Sagittarius",
    horoscope: "Adventure and learning call to you today. This is an excellent time for travel, education, or exploring new philosophies. Your optimism will inspire others, and you may receive an invitation that excites your adventurous spirit. Keep your mind open to new possibilities.",
    luckyNumbers: [9, 18, 27, 36],
    luckyColor: "Purple",
    compatibility: "Aries, Leo"
  },
  capricorn: {
    sign: "Capricorn",
    horoscope: "Your ambition and determination are at their peak today. This is an excellent time for career advancement or taking on new responsibilities. Your practical approach will help you achieve your goals. A mentor or authority figure may offer valuable guidance.",
    luckyNumbers: [10, 19, 28, 37],
    luckyColor: "Dark Green",
    compatibility: "Taurus, Virgo"
  },
  aquarius: {
    sign: "Aquarius",
    horoscope: "Your innovative thinking and humanitarian spirit shine today. This is an excellent time for brainstorming, networking, or working on projects that benefit others. You may receive recognition for your unique ideas. Stay true to your authentic self.",
    luckyNumbers: [11, 20, 29, 38],
    luckyColor: "Electric Blue",
    compatibility: "Gemini, Libra"
  },
  pisces: {
    sign: "Pisces",
    horoscope: "Your intuition and creativity are flowing freely today. This is an excellent time for artistic pursuits, meditation, or helping others in need. Your compassionate nature will be appreciated by those around you. Trust your dreams and inner wisdom.",
    luckyNumbers: [12, 21, 30, 39],
    luckyColor: "Sea Green",
    compatibility: "Cancer, Scorpio"
  }
};

export const getHoroscopeBySign = (sign: string): HoroscopeData | null => {
  const normalizedSign = sign.toLowerCase();
  return todaysHoroscopes[normalizedSign] || null;
};

export const getAllHoroscopes = (): HoroscopeData[] => {
  return Object.values(todaysHoroscopes);
};
