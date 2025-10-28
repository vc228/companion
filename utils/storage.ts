import AsyncStorage from '@react-native-async-storage/async-storage';
import { ChatMessage } from '@/types/chat';

const CHAT_HISTORY_KEY = '@companion_chat_history';

export const chatStorage = {
  /**
   * Save chat messages to local storage
   */
  async saveMessages(messages: ChatMessage[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(messages);
      await AsyncStorage.setItem(CHAT_HISTORY_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving chat messages:', error);
    }
  },

  /**
   * Load chat messages from local storage
   */
  async loadMessages(): Promise<ChatMessage[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(CHAT_HISTORY_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading chat messages:', error);
      return [];
    }
  },

  /**
   * Clear all chat messages from storage
   */
  async clearMessages(): Promise<void> {
    try {
      await AsyncStorage.removeItem(CHAT_HISTORY_KEY);
    } catch (error) {
      console.error('Error clearing chat messages:', error);
    }
  },
};
