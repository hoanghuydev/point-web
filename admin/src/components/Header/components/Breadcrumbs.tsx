import React, { useEffect, useState } from 'react';
import { Breadcrumb, theme } from 'antd';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/utils/constant';

const { useToken } = theme;

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const { token } = useToken();
  const [breadcrumbItems, setBreadcrumbItems] = useState<
    {
      title: React.ReactNode;
    }[]
  >([]);

  useEffect(() => {
    const pathSnippets = location.pathname.split('/').filter((i) => i);
    const createLinkItem = (route: typeof ROUTES.HOME) => ({
      title: (
        <Link to={route.url} style={{ color: token.colorTextLightSolid }}>
          {route.name}
        </Link>
      ),
    });

    if (pathSnippets.length === 0) {
      setBreadcrumbItems([createLinkItem(ROUTES.HOME)]);
      return;
    }

    const items = pathSnippets.map((snippet) => {
      const fullSnippet = `/${snippet}`;
      const route =
        Object.values(ROUTES).find((route) => route.url === fullSnippet) ??
        ROUTES.HOME;
      return createLinkItem(route);
    });

    setBreadcrumbItems(items);
    return () => {
      setBreadcrumbItems([]);
    };
  }, [location, token.colorTextLightSolid]);

  return (
    <Breadcrumb
      items={breadcrumbItems}
      style={{ color: token.colorTextLightSolid }}
      className="ml-4 hidden sm:flex"
    />
  );
};

export default Breadcrumbs;
