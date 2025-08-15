import Nav from '@/components/Nav';
import UserProfile from '@/components/UserProfile';
import Counter from '@/components/Counter';
import TodoList from '@/components/TodoList';
import PostList from '@/components/PostList';

export default function Home() {
  return (
    <div className="min-h-screen p-8">
      <Nav />
      <div className="max-w-4xl mx-auto space-y-8">
        <UserProfile 
          name="Elon Musk" 
          profilePicture="/pic.jpeg" 
          bio="Elon Reeve Musk FRS is a businessman, known for his leadership of Tesla, SpaceX, X, and the Department of Government Efficiency." 
        />
        <Counter />
        <TodoList />
        <PostList />
      </div>
    </div>
  );
}