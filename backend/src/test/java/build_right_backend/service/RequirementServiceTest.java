package build_right_backend.service;

import build_right_backend.entity.Project;
import build_right_backend.entity.Requirement;
import build_right_backend.repository.ProjectRepository;
import build_right_backend.repository.RequirementRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class RequirementServiceTest {

    @Mock
    private RequirementRepository requirementRepository;

    @Mock
    private ProjectRepository projectRepository;

    @InjectMocks
    private RequirementService requirementService;

    @Test
    void createRequirement_shouldSaveRequirement() {

        Project project = new Project("E Commerce", "Testing e commerce");

        when(projectRepository.findById(1L))
                .thenReturn(Optional.of(project));

        when(requirementRepository.save(any(Requirement.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Requirement result = requirementService.createRequirement(
                1L,
                "User Login",
                "Users should be able to log in"
        );

        assertNotNull(result);
        assertEquals("User Login", result.getTitle());
        assertEquals("Users should be able to log in", result.getDescription());

        verify(requirementRepository, times(1)).save(any(Requirement.class));
    }

    @Test
    void createRequirement_shouldThrowExceptionWhenProjectNotFound() {

        when(projectRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> requirementService.createRequirement(
                        1L,
                        "User Login",
                        "Users should be able to log in"
                )
        );

        assertEquals("Project not found", exception.getMessage());

        verify(requirementRepository, never()).save(any(Requirement.class));
    }

    @Test
    void getRequirementsByProject_shouldReturnRequirements() {

        Project project = new Project("E Commerce", "Testing e commerce");

        Requirement requirement = new Requirement();
        requirement.setTitle("User Login");
        requirement.setDescription("Users should be able to log in");
        requirement.setProject(project);

        when(projectRepository.existsById(1L)).thenReturn(true);
        when(requirementRepository.findByProjectId(1L))
                .thenReturn(List.of(requirement));

        List<Requirement> result =
                requirementService.getRequirementsByProject(1L);

        assertEquals(1, result.size());
        assertEquals("User Login", result.get(0).getTitle());

        verify(requirementRepository, times(1)).findByProjectId(1L);
    }

    @Test
    void getRequirementsByProject_shouldThrowExceptionWhenProjectNotFound() {

        when(projectRepository.existsById(1L)).thenReturn(false);

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> requirementService.getRequirementsByProject(1L)
        );

        assertEquals("Project not found", exception.getMessage());

        verify(requirementRepository, never()).findByProjectId(1L);
    }
}
