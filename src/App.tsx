import { RouterProvider } from 'react-router';
import { router } from './routes';
import { QuizProvider } from './context/QuizContext';

export default function App() {
  return (
    <QuizProvider>
      <RouterProvider router={router} />
    </QuizProvider>
  );
}
