import { Box, Stepper, Step, StepLabel, StepContent } from '@mui/material';

const FormStep = ({ activeStep, steps, children }) => {
  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((label, index) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
            {index === activeStep && (
              <StepContent>
                <Box sx={{ mt: 2 }}>{children}</Box>
              </StepContent>
            )}
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default FormStep;

