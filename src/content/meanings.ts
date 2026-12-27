// What each number means in each place: MEANINGS['profile.soul'][9] is the text for a 9 in Alma.
// The first part of the id is the group (`profile`, `pinnacle`, `destiny` or `tantric`), and the second one is
// the key of the attribute. Pages show "Significado por escribir" for every text that is missing here.
//
// This repository is public: the real interpretations must not be saved in it.
export const MEANINGS: Record<string, Record<string, string>> = {}

export const getMeaning = (id: string, value: number | string): string | undefined => MEANINGS[id]?.[value]
