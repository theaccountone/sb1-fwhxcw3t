import { GameState } from '../types/game';

const STORAGE_KEY = 'bubbleCollectorGame';

export const saveGameState = (gameState: GameState): void => {
  try {
    const dataToSave = {
      ...gameState,
      lastSaved: Date.now()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const loadGameState = (): GameState | null => {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const gameState = JSON.parse(savedData);
      return gameState;
    }
  } catch (error) {
    console.error('Failed to load game state:', error);
  }
  return null;
};

export const resetGameState = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const exportSave = (): string => {
  const savedData = localStorage.getItem(STORAGE_KEY);
  return savedData ? btoa(savedData) : '';
};

export const importSave = (saveData: string): boolean => {
  try {
    const decodedData = atob(saveData);
    const gameState = JSON.parse(decodedData);
    localStorage.setItem(STORAGE_KEY, decodedData);
    return true;
  } catch (error) {
    console.error('Failed to import save:', error);
    return false;
  }
};