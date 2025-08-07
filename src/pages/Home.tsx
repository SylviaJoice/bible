import Card from '../components/Card';
<div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl p-6 mb-8 text-center shadow">
  <h2 className="text-2xl md:text-3xl font-bold">Welcome to the Bible Verse App</h2>
  <p className="text-md mt-2 italic">"Your word is a lamp to my feet and a light to my path." — Psalm 119:105</p>
</div>

export default function Home() {
  const verses = [
    {
      title: 'John 3:16',
      description: 'For God so loved the world, that he gave his only Son...',
    },
    {
      title: 'Psalm 23:1',
      description: 'The Lord is my shepherd; I shall not want.',
    },
    {
      title: 'Philippians 4:13',
      description: 'I can do all things through Christ who strengthens me.',
    },
    {
      title: 'Romans 8:28',
      description: 'All things work together for good to those who love God...',
    },
    {
      title: 'Isaiah 41:10',
      description: 'Fear not, for I am with you; be not dismayed...',
    },
    {
      title: 'Numbers 6:24',
      description: 'The Lord Bless you and keep you...',
    },
    {
      title: '1 John 4:19',
      description: 'We love because he first loved us.',
    },
    {
      title: 'Psalm 147:3',
      description: 'He heals the brokenhearted and binds up their wounds.',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Bible Verse of the Day</h1>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {verses.map((verse, index) => (
          <Card key={index} title={verse.title} description={verse.description} />
        ))}
      </div>
    </div>
  );
}
