import React, { useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';

import { useMediaQuery } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useLogOut } from '../hooks/useLogout';
import IconButton from '@mui/material/IconButton';
import Avatar from '@mui/material/Avatar';

const Navbar = () => {
  const nav = useNavigate();
  const { logout } = useLogOut();
  const isSmallScreen = useMediaQuery('(max-width: 600px)');
  const [anchorElMenu1, setAnchorElMenu1] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];

  const handleMenu1Click = (event) => {
    setAnchorElMenu1(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorElMenu1(null);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handleSettingClick = (event) => {
    if (event.target.textContent === 'Logout') {
      logout();
    }
    else if (event.target.textContent === 'Profile') {
      nav('/profile');
    }
    else if (event.target.textContent === 'Dashboard') {
      nav('/projects');
    }
    else if (event.target.textContent === 'Account') {
      nav('/account');
    }
    handleCloseUserMenu();
  };
  

  const openMenu1 = Boolean(anchorElMenu1);

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#b6e4fc" }}>
      <Toolbar>
        <Typography
          sx={{
            color: "#53B3E2",
            fontFamily: 'Poppins',
            fontSize: '1.8rem',
            fontWeight: 700,
            WebkitTextStroke: '0.4px black',
            mr: '1rem'
          }}>
          SPM
        </Typography>
        {isSmallScreen ? (
          <>
            <Button
              onClick={handleMenu1Click}
            >
              <MenuIcon />
            </Button>
            <Menu
              anchorEl={anchorElMenu1}
              open={openMenu1}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
            >
              <MenuItem
                onClick={() => { nav('/projects'); handleMenuClose() }}
                sx={{
                  fontFamily: 'Poppins'
                }}>
                Projects
              </MenuItem>
              <MenuItem
                onClick={() => { nav('/explore'); handleMenuClose() }}
                sx={{
                  fontFamily: 'Poppins'
                }}>
                Explore
              </MenuItem>
              <MenuItem
                onClick={() => { nav('#Profile'); handleMenuClose() }}
                sx={{
                  fontFamily: 'Poppins'
                }}>
                Profile
              </MenuItem>
            </Menu>
          </>
        ) : (
          <>
            <Button
              style={{
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '0.9rem',
                marginLeft: '1rem',
              }}
              onClick={() => nav('/projects')
              }>
              <Typography sx={{ color: "#000" }}>Projects</Typography>
            </Button>
            <Button
              style={{
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '0.9rem',
                marginLeft: '1rem',
              }}
              onClick={() => nav('/explore')
              }>
              <Typography sx={{ color: "#000" }}>Explore</Typography>
            </Button>
            <Button
              style={{
                fontFamily: 'Poppins',
                fontWeight: 500,
                fontSize: '0.9rem',
                marginLeft: '1rem',
              }}
              onClick={() => nav('#Profile')
              }>
              <Typography sx={{ color: "#000" }}>Profile</Typography>
            </Button>
          </>
        )}
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              border: 'solid 2px #53B3E2',
              borderRadius: '5rem',
              padding: '0 1em',
              marginLeft: '8rem',
              width: '30rem',
            }}
          >
            <SearchIcon sx={{ mr: 1, color: '#53b3e2' }} />
            <InputBase
              sx={{
                padding: '0.25rem 0.1rem',
                fontFamily: 'Poppins',
                fontSize: '0.85rem'
              }}
              placeholder="Search Projects.."
              inputProps={{ 'aria-label': 'search' }}
            />
          </Box>
        </Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'right',
            justifyContent: 'space-between',
            ml: 'auto'
          }}
        >
          {/* <LogoutIcon
            sx={{
              color: theme.palette.primary.main,
              cursor: 'pointer',
              width: '2rem',
            }}
            onClick={logout}
          /> */}
          <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
            <Avatar alt="Remy Sharp" src="" />
          </IconButton>
          <Menu
            sx={{ mt: '45px' }}
            id="menu-appbar"
            anchorEl={anchorElUser}
            anchorOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            keepMounted
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
            open={Boolean(anchorElUser)}
            onClose={handleCloseUserMenu}
          >
            {settings.map((setting) => (
              <MenuItem key={setting} onClick={handleSettingClick}>
                <Typography textAlign="center">{setting}</Typography>
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;