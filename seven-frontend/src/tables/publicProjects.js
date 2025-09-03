import * as React from 'react';
import { Paper, Button } from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import './table.css';
import { useAuthContext } from '../hooks/useAuthcontext';
import { useState, useEffect } from 'react';


const dateOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
}

export default function Public({ projects }) {
    const { user } = useAuthContext();

    const columns = [
        {
            field: 'id',
            sortable: false,
            headerName: 'S NO.',
            disableColumnMenu: true,
            width: 100,
            headerAlign: 'center',
            align: 'center',
            fontSize: '1rem',
            headerClassName: 'table-header',
            renderCell: (params) => (
                <div sx={{ fontSize: '0.9rem' }}> {params.value}</div>
                ),
        },
        {
            field: 'name',
            sortable: false,
            headerName: 'Project Name',
            disableColumnMenu: true,
            width: 400,
            headerClassName: 'table-header',
            renderCell: (params) => (
                <a href={`project/${params.value}`}
                    style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        fontSize: '0.9rem',
                        textDecoration: 'none',
                        color: '#000',
                        marginLeft: '1rem',
                    }}
                    ><p>{params.value}</p></a>
                    ),
        },
        {
            field: 'owner',
            sortable: false,
            headerName: 'Owner',
            disableColumnMenu: true,
            width: 300,
            headerAlign: 'center',
            align: 'center',
            headerClassName: 'table-header',
            renderCell: (params) => (
                <div sx={{ fontSize: '0.9rem' }}>{params.value}</div>
                ),
        },
        {
            field: 'createdAt',
            sortable: false,
            headerName: 'Created At',
            disableColumnMenu: true,
            width: 300,
            headerAlign: 'center',
            align: 'center',
            headerClassName: 'table-header',
            renderCell: (params) => (
                <div sx={{ fontSize: '0.9rem' }}>{params.value}</div>
            ),
        },
        {
            field: 'join',
            sortable: false,
            headerName: '',
            disableColumnMenu: true,
            width: 100,
            headerAlign: 'center',
            align: 'center',
            headerClassName: 'table-header',
            renderCell: (params) => (
                <Button 
                sx={{ fontSize: '0.9rem' }}
                onClick={() => {Join(params.value)}}
                >Join
                </Button>
            ),
        },
    ];
    
    const getRowClassName = (params) => {
        return params.id % 2 === 0 ? 'even-row' : 'odd-row'; // Apply alternate row colors
    };
    const Join = async (projectName) => {
        const response = await fetch('http://localhost:8080/api/projects/addTeam', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.token}`
            },
            body: JSON.stringify({ 'projectName': projectName, 'teamName': user.user.username, 'teamMembers': [user.user.username]})
        })
    
        const data = await response.json();
        if (response.ok) {
            console.log(data);
            window.location.reload();
        } else {
            alert(data.message);
        }
    }
    const [modifiedProjects, setModifiedProjects] = useState(projects);
    useEffect(() => {
        let proj = []
        projects.forEach((project, index) => {
            if (!(project.Teams && project.Teams.includes(user.user.username))) {
                proj.push(project);
            }
        });
        setModifiedProjects(proj);
    }, [projects]);

    const rows = modifiedProjects.map((project, index) => ({
        id: index + 1,
        name: project.title,
        owner: project.admins[0],
        join: project.title,
        createdAt: new Date(project.createdAt).toLocaleDateString('en-IN', dateOptions),
    }));
    return (
        <Paper>
            <DataGrid
                rows={rows}
                columns={columns}

                initialState={{
                    pagination: {
                        paginationModel: { page: 0, pageSize: 10 },
                    },
                }}
                getRowId={(row) => row.id}
                getRowClassName={getRowClassName}
                autoHeight
                disableRowSelectionOnClick
            />
        </Paper>
    );
}
