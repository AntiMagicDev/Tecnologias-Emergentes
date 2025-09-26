// material-ui
import { Stack, Box, Button, Grid, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
// project import
import MainCard from 'components/MainCard';
// ant-design/icons
import { PlusOutlined } from '@ant-design/icons';
// react-router-dom
import { Link } from 'react-router-dom';

import TeacherActions from './components/TeacherActions';

const createData = (document, name, lastName, address, age) => {
  return { document, name, lastName, address, age };
};

const rows = [
  createData(4567890123, 'Camila', 'Martínez López', 'Calle 10 # 20-30, Barrio San Antonio, Manizales', 34),
  createData(5678901234, 'Andrés', 'Cortés Villamil', 'Carrera 7 # 45-12, Barrio Santa Bárbara, Bogotá', 29),
  createData(6789012345, 'Isabela', 'Moreno Díaz', 'Avenida 80 # 33-44, Unidad Residencial Altavista, Medellín', 41),
  createData(7890123450, 'Felipe', 'Reyes Torres', 'Carrera 15 # 25-60, Barrio Las Palmas, Pereira', 25),
  createData(8901234561, 'Mariana', 'Suárez Castaño', 'Calle 45 # 8-19, Conjunto Residencial La Esperanza, Cali', 38),
  createData(9012345672, 'Julián', 'Herrera Ríos', 'Carrera 9 # 12-34, Barrio Centro Histórico, Cartagena', 31)
];

const Teachers = () => {
  return (
    <Stack spacing={3}>
      <Grid container direction="row-reverse">
        <Button size="small" variant="contained" component={Link} to="/teachers/create">
          <PlusOutlined style={{ marginRight: 5 }} /> Add Teacher
        </Button>
      </Grid>
      <MainCard title="Teachers">
        <Stack spacing={0.75} sx={{ mt: -1.5 }}>
          <Box sx={{ height: 'auto', width: '100%' }}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>Document</TableCell>
                  <TableCell align="right">Name</TableCell>
                  <TableCell align="right">Last name</TableCell>
                  <TableCell align="right">Address</TableCell>
                  <TableCell align="right">Age</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <TableRow key={row.document} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {row.document}
                    </TableCell>
                    <TableCell align="right">{row.name}</TableCell>
                    <TableCell align="right">{row.lastName}</TableCell>
                    <TableCell align="right">{row.address}</TableCell>
                    <TableCell align="right">{row.age}</TableCell>
                    <TableCell align="right">
                      <TeacherActions teacherId={row.document} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Stack>
      </MainCard>
    </Stack>
  );
};
export default Teachers;
