import PropTypes from 'prop-types';
// material-ui
import {
  Typography,
  Stack,
  LinearProgress,
  Grid,
  TextField,
  MenuItem,
  Button,
  Select,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Radio,
  InputLabel,
  FormControl
} from '@mui/material';

// project import
import MainCard from 'components/MainCard';
// react-router-dom
import { Link } from 'react-router-dom';

const TeacherForm = ({ teacher, isEdit }) => {
  if (!teacher && isEdit) {
    return <LinearProgress />;
  }

  return (
    <Stack spacing={3} px={20}>
      <MainCard>
        <Grid container spacing={3}>
          <Grid item xs={6} sm={4} md={6} lg={4}>
            <Typography variant="h5" fontWeight="bold">
              Basic details
            </Typography>
          </Grid>
          <Grid item xs={6} sm={4} md={6} lg={8}>
            <Stack spacing={2}>
              <TextField id="name" label="Name" variant="outlined" defaultValue={teacher.name} />
              <TextField id="lastName" label="Last Name" variant="outlined" defaultValue={teacher.lastName} />
              <TextField id="email" label="Email" variant="outlined" defaultValue={teacher.email} />
              <TextField id="phone" label="Phone" variant="outlined" defaultValue={teacher.phone} />
              <TextField id="address" label="Address" variant="outlined" defaultValue={teacher.address} />
              <TextField id="age" label="Age" variant="outlined" defaultValue={teacher.age} />
              <FormLabel id="gender-radio-group-label">Gender</FormLabel>
              <RadioGroup aria-labelledby="gender-radio-group-label" defaultValue={teacher.gender} row>
                <FormControlLabel value="female" control={<Radio />} label="Female" />
                <FormControlLabel value="male" control={<Radio />} label="Male" />
                <FormControlLabel value="other" control={<Radio />} label="Other" />
              </RadioGroup>
            </Stack>
          </Grid>
        </Grid>
      </MainCard>

      <MainCard>
        <Grid container spacing={3}>
          <Grid item xs={6} sm={4} md={6} lg={4}>
            <Typography variant="h5" fontWeight="bold">
              Identity
            </Typography>
          </Grid>
          <Grid item xs={6} sm={4} md={6} lg={8}>
            <Stack spacing={2}>
              <FormControl>
                <InputLabel id="type-document-label">Type Document</InputLabel>
                <Select labelId="type-document-label" defaultValue={teacher.typeDocument} id="typeDocument" label="Type Document">
                  <MenuItem value="passport">Passport</MenuItem>
                  <MenuItem value="identification_card">Identification Card</MenuItem>
                </Select>
              </FormControl>
              <TextField id="numberDocument" label="Number document" variant="outlined" defaultValue={teacher.numberDocument} />
              <FormLabel id="date-birth-label">Date of birth</FormLabel>
              <TextField id="dateBirth" type="date" variant="outlined" placeholder="YY/MM/AAA" defaultValue={teacher.dateBirth} />
            </Stack>
          </Grid>
        </Grid>
      </MainCard>

      <MainCard>
        <Grid container spacing={3}>
          <Grid item xs={6} sm={4} md={6} lg={4}>
            <Typography variant="h5" fontWeight="bold">
              Subjects
            </Typography>
          </Grid>
          <Grid item xs={6} sm={4} md={6} lg={8}>
            <Stack spacing={2}>
              <FormControl>
                <InputLabel id="type-subject-label">Subject</InputLabel>
                <Select labelId="type-subject-label" defaultValue={teacher.typeSubject} id="typeSubject" label="Subject">
                  <MenuItem value="software_development">Software development</MenuItem>
                  <MenuItem value="machine_learning">Machine Learning</MenuItem>
                  <MenuItem value="mathematics">Mathematics</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Grid>
        </Grid>
      </MainCard>

      <MainCard>
        <Grid container spacing={3}>
          <Grid item xs={6} sm={4} md={6} lg={4}>
            <Typography variant="h5" fontWeight="bold">
              Teacher
            </Typography>
          </Grid>
          <Grid item xs={6} sm={4} md={6} lg={8}>
            <Stack spacing={2}>
              <TextField id="codeOfTeacher" label="Code of teacher" variant="outlined" defaultValue={teacher.codeOfTeacher} />
            </Stack>
          </Grid>
        </Grid>
      </MainCard>

      <Stack>
        <Grid container spacing={2} direction="row-reverse">
          <Grid item>
            <Button size="small" variant="contained">
              {isEdit ? 'Update' : 'Create'}
            </Button>
          </Grid>

          <Grid item>
            <Button size="small" variant="outlined" component={Link} to="/teachers">
              Cancel
            </Button>
          </Grid>
        </Grid>
      </Stack>
    </Stack>
  );
};

TeacherForm.propTypes = {
  teacher: PropTypes.object,
  isEdit: PropTypes.bool
};

const defaultTeacher = {
  name: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  age: 0,
  gender: 'male',
  typeDocument: 'passport',
  typeSubject: 'machine_learning',
  numberDocument: '',
  dateBirth: ''
};

TeacherForm.defaultProps = {
  teacher: defaultTeacher,
  isEdit: false
};

export default TeacherForm;
