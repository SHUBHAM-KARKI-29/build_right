package build_right_backend.service;

import build_right_backend.entity.Project;
import build_right_backend.repository.ProjectRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProjectServiceTest {

    @Mock
    private ProjectRepository projectRepository;

    @InjectMocks
    private ProjectService projectService;

    @Test
    void createProject_shouldSaveAndReturnProject() {

        Project project = new Project("E Commerce", "Testing e commerce");

        when(projectRepository.save(any(Project.class))).thenReturn(project);

        Project result = projectService.createProject(
                "E Commerce",
                "Testing e commerce"
        );

        assertNotNull(result);
        assertEquals("E Commerce", result.getName());

        verify(projectRepository, times(1)).save(any(Project.class));
    }

    @Test
    void getAllProjects_shouldReturnAllProjects() {

        List<Project> projects = List.of(
                new Project("E Commerce", "Testing e commerce"),
                new Project("Portfolio", "Personal portfolio website")
        );

        when(projectRepository.findAll()).thenReturn(projects);

        List<Project> result = projectService.getAllProjects();

        assertEquals(2, result.size());
        verify(projectRepository, times(1)).findAll();
    }
}