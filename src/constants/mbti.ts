export const MBTI_TYPES = [
  "INTJ","INTP","ENTJ","ENTP",
  "INFJ","INFP","ENFJ","ENFP",
  "ISTJ","ISFJ","ESTJ","ESFJ",
  "ISTP","ISFP","ESTP","ESFP",
] as const;

export type MBTIType = typeof MBTI_TYPES[number];

export const MBTI_INFO: Record<MBTIType, { emoji: string; nickname: string; color: string }> = {
  INTJ: { emoji: "🏹", nickname: "전략가", color: "#4A5568" },
  INTP: { emoji: "🔬", nickname: "논리술사", color: "#2B6CB0" },
  ENTJ: { emoji: "👑", nickname: "통솔자", color: "#744210" },
  ENTP: { emoji: "💡", nickname: "변론가", color: "#276749" },
  INFJ: { emoji: "🌙", nickname: "옹호자", color: "#553C9A" },
  INFP: { emoji: "🌿", nickname: "중재자", color: "#2F855A" },
  ENFJ: { emoji: "🌟", nickname: "선도자", color: "#C05621" },
  ENFP: { emoji: "🦋", nickname: "활동가", color: "#B7791F" },
  ISTJ: { emoji: "🏛️", nickname: "현실주의자", color: "#2C5282" },
  ISFJ: { emoji: "🛡️", nickname: "수호자", color: "#285E61" },
  ESTJ: { emoji: "⚖️", nickname: "경영자", color: "#744210" },
  ESFJ: { emoji: "🤝", nickname: "집정관", color: "#702459" },
  ISTP: { emoji: "🔧", nickname: "장인", color: "#1A365D" },
  ISFP: { emoji: "🎨", nickname: "모험가", color: "#22543D" },
  ESTP: { emoji: "⚡", nickname: "사업가", color: "#7B341E" },
  ESFP: { emoji: "🎭", nickname: "연예인", color: "#97266D" },
};
