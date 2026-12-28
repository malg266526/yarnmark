import { useLocalStorage } from '@/hooks/useLocalStorage';

export const BUY_TICKET_VISITED_STORAGE_KEY = 'isBuyLinkVisited';

export const useBuyTicketVisited = () => useLocalStorage(BUY_TICKET_VISITED_STORAGE_KEY, false);
