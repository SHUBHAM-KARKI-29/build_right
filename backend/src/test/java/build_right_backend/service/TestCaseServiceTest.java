package build_right_backend.service;

import build_right_backend.entity.Requirement;
import build_right_backend.entity.TestCase;
import build_right_backend.repository.RequirementRepository;
import build_right_backend.repository.TestCaseRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class TestCaseServiceTest {

    @Mock
    private TestCaseRepository testCaseRepository;

    @Mock
    private RequirementRepository requirementRepository;

    @InjectMocks
    private TestCaseService testCaseService;

    @Test
    void createTestCase_shouldSaveTestCase() {

        Requirement requirement = new Requirement();

        when(requirementRepository.findById(1L))
                .thenReturn(Optional.of(requirement));

        when(testCaseRepository.save(any(TestCase.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        TestCase result = testCaseService.createTestCase(
                1L,
                "Verify login",
                "Enter valid email and password",
                "User should log in successfully"
        );

        assertNotNull(result);
        assertEquals("Verify login", result.getTitle());
        assertEquals("Enter valid email and password", result.getSteps());
        assertEquals("User should log in successfully", result.getExpectedResult());

        verify(testCaseRepository, times(1)).save(any(TestCase.class));
    }

    @Test
    void createTestCase_shouldThrowExceptionWhenRequirementNotFound() {

        when(requirementRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> testCaseService.createTestCase(
                        1L,
                        "Verify login",
                        "Enter credentials",
                        "Login successful"
                )
        );

        assertEquals("Requirement not found", exception.getMessage());

        verify(testCaseRepository, never()).save(any(TestCase.class));
    }

    @Test
    void getTestCasesByRequirement_shouldReturnTestCases() {

        Requirement requirement = new Requirement();

        TestCase testCase = new TestCase();
        testCase.setTitle("Verify login");
        testCase.setRequirement(requirement);

        when(requirementRepository.existsById(1L)).thenReturn(true);
        when(testCaseRepository.findByRequirementId(1L))
                .thenReturn(List.of(testCase));

        List<TestCase> result =
                testCaseService.getTestCasesByRequirement(1L);

        assertEquals(1, result.size());
        assertEquals("Verify login", result.get(0).getTitle());

        verify(testCaseRepository, times(1)).findByRequirementId(1L);
    }

    @Test
    void getTestCasesByRequirement_shouldThrowExceptionWhenRequirementNotFound() {

        when(requirementRepository.existsById(1L)).thenReturn(false);

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> testCaseService.getTestCasesByRequirement(1L)
        );

        assertEquals("Requirement not found", exception.getMessage());

        verify(testCaseRepository, never()).findByRequirementId(1L);
    }

    @Test
    void updateTestCaseStatus_shouldUpdateStatus() {

        TestCase testCase = new TestCase();
        testCase.setTitle("Verify login");
        testCase.setStatus("NOT_RUN");

        when(testCaseRepository.findById(1L))
                .thenReturn(Optional.of(testCase));

        when(testCaseRepository.save(any(TestCase.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        TestCase result = testCaseService.updateTestCaseStatus(1L, "PASS");

        assertEquals("PASS", result.getStatus());

        verify(testCaseRepository, times(1)).save(testCase);
    }

    @Test
    void updateTestCaseStatus_shouldRejectInvalidStatus() {

        IllegalArgumentException exception = assertThrows(
                IllegalArgumentException.class,
                () -> testCaseService.updateTestCaseStatus(1L, "INVALID")
        );

        assertEquals("Invalid test case status", exception.getMessage());

        verify(testCaseRepository, never()).findById(1L);
        verify(testCaseRepository, never()).save(any(TestCase.class));
    }

    @Test
    void updateTestCase_shouldUpdateTestCaseDetails() {

        TestCase testCase = new TestCase();
        testCase.setTitle("Old title");
        testCase.setSteps("Old steps");
        testCase.setExpectedResult("Old result");

        when(testCaseRepository.findById(1L))
                .thenReturn(Optional.of(testCase));

        when(testCaseRepository.save(any(TestCase.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        TestCase result = testCaseService.updateTestCase(
                1L,
                "Updated title",
                "Updated steps",
                "Updated result"
        );

        assertEquals("Updated title", result.getTitle());
        assertEquals("Updated steps", result.getSteps());
        assertEquals("Updated result", result.getExpectedResult());

        verify(testCaseRepository, times(1)).save(testCase);
    }

    @Test
    void deleteTestCase_shouldDeleteExistingTestCase() {

        TestCase testCase = new TestCase();

        when(testCaseRepository.findById(1L))
                .thenReturn(Optional.of(testCase));

        testCaseService.deleteTestCase(1L);

        verify(testCaseRepository, times(1)).delete(testCase);
    }

}