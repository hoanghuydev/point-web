import React, { useMemo, useState } from 'react';
import logo from '@/assets/logo.webp';
import logoMd from '@/assets/logo-md.webp';
import Button from '../Button';
import { FaArrowRight, FaRegCircleUser } from 'react-icons/fa6';
import { RiMenu2Line } from 'react-icons/ri';
import MobileSideMenu from './components/MobileSideMenu';
import NavItem, { NavItemInterface } from './components/NavItem';
import { ACCESS_TOKEN_KEY, ROUTES } from '@/utils/constant';
import { Link, useNavigate } from 'react-router-dom';
import OptimizedImage from '../OptimizedImage';
import { authStateSelector } from './../../redux/selector.ts';
import { useSelector } from 'react-redux';
import type { MenuProps } from 'antd';
import { Dropdown } from 'antd';
import { useAppDispatch } from '../../redux/hook.ts';
import { logout } from '@features/auth/authSlice.ts';

const listNavItems: NavItemInterface[] = [
    {
        label: 'CTV',
        href: ROUTES.HOME,
        dropDown: false,
    },
    {
        label: 'Đại Lý',
        href: ROUTES.ROLLOVER,
        dropDown: false,
    },
    {
        label: 'Tăng Thu Nhập',
        href: ROUTES.INCOME,
        dropDown: false,
    },
    {
        label: 'Công Việc',
        href: ROUTES.JOBS,
        dropDown: false,
    },
    {
        label: 'Về Chúng Tôi',
        href: ROUTES.ABOUT_US,
        dropDown: false,
    },
    {
        label: 'Đối Tác',
        href: '#',
        dropDown: false,
    },
    {
        label: 'Hỗ Trợ',
        href: ROUTES.SUPPORT,
        dropDown: false,
    },
];
const userMenuItems: MenuProps['items'] = [
    {
        key: 'PROFILE',
        label: (
            <a className="block px-4 py-2 text-[#584f78] hover:bg-[#f5f3f9] transition-colors duration-200">
                Trang cá nhân
            </a>
        ),
    },
    {
        key: 'MISSION',
        label: (
            <a className="block px-4 py-2 text-[#584f78] hover:bg-[#f5f3f9] transition-colors duration-200">
                Công việc
            </a>
        ),
    },

    {
        key: 'LOGOUT',
        label: (
            <a className="block px-4 py-2 text-[#584f78] hover:bg-[#f5f3f9] transition-colors duration-200">
                Đăng xuất
            </a>
        ),
    },
];
const Header: React.FC = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
    const { me } = useSelector(authStateSelector);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    function handleSignOut() {
        dispatch(logout())
            .unwrap()
            .then(() => {
                localStorage.removeItem(ACCESS_TOKEN_KEY);
                window.location.href = '/';
            });
    }

    const navItems = useMemo(() => {
        if (me) {
            return [
                {
                    label: 'Trang cá nhân',
                    href: ROUTES.PROFILE,
                    dropDown: false,
                },
                ...listNavItems,
            ];
        }
        return listNavItems;
    }, [me]);

    const handleUserMenuClick: MenuProps['onClick'] = ({ key }) => {
        switch (key) {
            case 'LOGOUT':
                handleSignOut();
                break;
            case 'PROFILE':
                navigate(ROUTES.PROFILE);
                break;
            case 'MISSION':
                navigate(ROUTES.MISSION);
                break;
        }
    };

    return (
        <header className="h-[72px] grid place-items-center bg-white text-[#584f78] border-b-[1px] border-b-[#584f78]">
            <div className="lg:container h-full w-full px-5 lg:px-0 flex justify-between items-center">
                <Link to={ROUTES.HOME}>
                    <OptimizedImage
                        sizes="(max-width: 1024px) 211px, (min-width: 1280px) 211px"
                        src={logo}
                        className="h-[26px] w-[105px] block lg:hidden xl:block"
                        alt="Logo"
                        loading="lazy"
                    />
                    <OptimizedImage
                        sizes="100px"
                        src={logoMd}
                        className="h-[50px] xl:hidden lg:block hidden"
                        alt="Logo"
                        loading="lazy"
                    />
                </Link>

                {/* Desktop Navigation */}
                <ul className="lg:flex h-full hidden list-none gap-4">
                    {navItems.map((item, index) => (
                        <NavItem
                            key={index}
                            href={item.href}
                            dropDown={item.dropDown}
                            items={item.items}
                        >
                            {item.label}
                        </NavItem>
                    ))}
                </ul>

                {me ? (
                    <div>
                        <Dropdown
                            menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
                            placement="topRight"
                            className="lg:flex hidden"
                            trigger={['click']}
                        >
                            <FaRegCircleUser fontSize={24} className="cursor-pointer" />
                        </Dropdown>
                    </div>
                ) : (
                    <Button
                        secondary
                        className="p-2 ps-3 items-center justify-center lg:flex hidden"
                        icon={
                            <div className="bg-[#291d4c] text-white rounded-md w-8 h-8 grid place-items-center">
                                <FaArrowRight />
                            </div>
                        }
                        href={ROUTES.LOGIN}
                    >
                        Sign in
                    </Button>
                )}

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMobileMenuOpen(true)}
                    className="lg:hidden block hover:cursor-pointer"
                    aria-label="Open menu"
                >
                    <RiMenu2Line fontSize={24} className="text-[#291d4c]" />
                </button>

                {/* Mobile Side Menu */}
                <MobileSideMenu
                    isOpen={mobileMenuOpen}
                    onClose={() => setMobileMenuOpen(false)}
                    navItems={navItems}
                />
            </div>
        </header>
    );
};

export default Header;
