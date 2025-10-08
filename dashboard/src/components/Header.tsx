import { FC, useContext } from 'react';
import { observer } from 'mobx-react-lite';
import { RootStoreContext } from '@/context/RootStoreProvider';

interface HeaderProps {}

const Header: FC<HeaderProps> = () => {
  const { authStore } = useContext(RootStoreContext);

  const handleLogout = () => {
    authStore.logout();
  };

  return (
    <header className="flex items-center justify-between bg-blue-600 px-2 text-white">
      <div>MIAC task</div>
      <div>
        <button
          onClick={handleLogout}
          className="min-w-full px-2 py-2 text-left hover:bg-blue-500"
        >
          Выход
        </button>
      </div>
    </header>
  );
};

export default observer(Header);
