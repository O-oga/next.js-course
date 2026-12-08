import { watchlist } from "../watchlist-store";

export default function WatchlistPage() {
  return (
    <ul>
        {watchlist.length ? watchlist.map((show) => (
            <li key={show}>{show}</li>
        )) : <li>No shows in watchlist</li>}
    </ul>
  );
}