import { useState } from 'react';

export default function Mural() {
  const [tweets, setTweets] = useState(["Estudando muito!"]);
  const [novoTweet, setNovoTweet] = useState("React é show");

  const enviarTweet = () => {
    setTweets([...tweets, novoTweet]);
    setNovoTweet("");
  };

  return (
    <div>
      <ul>
        {tweets.map((tweet, idx) => (
          <li key={idx}>{tweet}</li>
        ))}
      </ul>
      <input
        value={novoTweet}
        onChange={(e) => setNovoTweet(e.target.value)}
      />
      <button onClick={enviarTweet}>Postar</button>
    </div>
  );
}
