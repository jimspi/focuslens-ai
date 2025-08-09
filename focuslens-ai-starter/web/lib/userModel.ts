export type UserModel = {
  interests: string[];
  brands_mentioned: string[];
  style_notes: string[];
  budget_hint?: 'low'|'moderate'|'high';
  last_updated?: string;
};

export function initUserModel(): UserModel {
  return { interests: [], brands_mentioned: [], style_notes: [], last_updated: new Date().toISOString() };
}

export function mergeUserModels(base: UserModel, delta: Partial<UserModel>): UserModel {
  const merged: UserModel = {
    interests: Array.from(new Set([...(base.interests||[]), ...(delta.interests||[]||[])])),
    brands_mentioned: Array.from(new Set([...(base.brands_mentioned||[]), ...(delta.brands_mentioned||[]||[])])),
    style_notes: Array.from(new Set([...(base.style_notes||[]), ...(delta.style_notes||[]||[])])),
    budget_hint: delta.budget_hint || base.budget_hint,
    last_updated: new Date().toISOString()
  };
  return merged;
}
