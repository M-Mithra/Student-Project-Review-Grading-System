import * as React from 'react';
import Paper from '@mui/material/Paper';
import { DataGrid } from '@mui/x-data-grid';
import './table.css';

const dateOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
}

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
        field: 'subType',
        sortable: false,
        headerName: 'Submisison Type',
        disableColumnMenu: true,
        width: 200,
        headerAlign: 'center',
        align: 'center',
        headerClassName: 'table-header',
        renderCell: (params) => (
            <div sx={{ fontSize: '0.9rem' }}>{params.value}</div>
        ),
    },
    {
        field: 'privPub',
        sortable: false,
        headerName: 'Type of Project',
        disableColumnMenu: true,
        width: 200,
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
];

const getRowClassName = (params) => {
    return params.id % 2 === 0 ? 'even-row' : 'odd-row'; // Apply alternate row colors
};

export default function Created({ projects }) {
    const rows = projects.map((project, index) => ({
        id: index + 1,
        name: project.title,
        owner: project.admins[0],
        subType: project.Team_or_Individual === 1 ? 'Team' : 'Individual',
        privPub: project.isPrivate === 1 ? 'Private' : 'Public',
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
