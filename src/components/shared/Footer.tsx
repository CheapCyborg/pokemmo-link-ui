export const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white py-6 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>
          &copy;
          {' '}
          {new Date().getFullYear()}
          {' '}
          PokeMMO Link. All rights reserved. Not affiliated with
          PokeMMO.
        </p>
      </div>
    </footer>
  );
};
