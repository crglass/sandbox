import { Outlet, Link } from 'react-router-dom';
import { css } from '@emotion/react';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';

const Layout = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: #e2e8f0;
  font-family: 'Inter', system-ui, -apple-system;
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 3rem;
`;

const Brand = styled(motion.div)`
  font-size: 1.5rem;
  font-weight: 700;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1rem;
`;

const NavLink = styled(Link)`
  color: #93c5fd;
  text-decoration: none;
  font-weight: 600;
  &:hover {
    text-decoration: underline;
  }
`;

const Content = styled.main`
  padding: 2rem 3rem 4rem;
`;

const gradientBorder = css`
  border-radius: 24px;
  padding: 2px;
  background: linear-gradient(120deg, rgba(96, 165, 250, 0.8), rgba(129, 140, 248, 0.8));
`;

function App() {
  return (
    <Layout>
      <Header>
        <Brand initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          HigherEd Knowledge Atlas
        </Brand>
        <Nav>
          <NavLink to="/">Knowledge Explorer</NavLink>
        </Nav>
      </Header>
      <Content css={gradientBorder}>
        <div
          css={css`
            background: rgba(15, 23, 42, 0.82);
            border-radius: 22px;
            padding: 2rem;
            box-shadow: 0 20px 45px rgba(15, 23, 42, 0.55);
          `}
        >
          <Outlet />
        </div>
      </Content>
    </Layout>
  );
}

export default App;
