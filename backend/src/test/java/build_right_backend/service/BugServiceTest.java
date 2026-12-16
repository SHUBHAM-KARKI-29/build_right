package build_right_backend.service;

import build_right_backend.entity.Bug;
import build_right_backend.entity.Project;
import build_right_backend.repository.BugRepository;
import build_right_backend.repository.ProjectRepository;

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
class BugServiceTest {

    @Mock
    private BugRepository bugRepository;

    @Mock
    private ProjectRepository projectRepository;

    @InjectMocks
    private BugService bugService;

    @Test
    void createBug_shouldSaveAndReturnBug() {

        Project project = new Project("E Commerce", "Testing e commerce");

        when(projectRepository.findById(1L))
                .thenReturn(Optional.of(project));

        when(bugRepository.save(any(Bug.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Bug result = bugService.createBug(
                1L,
                "Login button not responding",
                "Login button does not work",
                "Open login page and click Login",
                "User should log in",
                "Nothing happens",
                "CRITICAL",
                "HIGH"
        );

        assertNotNull(result);
        assertEquals("Login button not responding", result.getTitle());
        assertEquals("CRITICAL", result.getSeverity());
        assertEquals("HIGH", result.getPriority());

        verify(bugRepository, times(1)).save(any(Bug.class));
    }

    @Test
    void createBug_shouldThrowExceptionWhenProjectNotFound() {

        when(projectRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> bugService.createBug(
                        1L,
                        "Login button not responding",
                        "Login button does not work",
                        "Open login page and click Login",
                        "User should log in",
                        "Nothing happens",
                        "CRITICAL",
                        "HIGH"
                )
        );

        assertEquals("Project not found", exception.getMessage());

        verify(bugRepository, never()).save(any(Bug.class));
    }

    @Test
    void getBugsByProject_shouldReturnBugs() {

        Bug bug = new Bug();
        bug.setTitle("Login button not responding");

        when(bugRepository.findByProjectId(1L))
                .thenReturn(List.of(bug));

        List<Bug> result = bugService.getBugsByProject(1L);

        assertEquals(1, result.size());
        assertEquals("Login button not responding", result.get(0).getTitle());

        verify(bugRepository, times(1)).findByProjectId(1L);
    }

    @Test
    void getBugById_shouldReturnBug() {

        Bug bug = new Bug();
        bug.setTitle("Login button not responding");

        when(bugRepository.findById(1L))
                .thenReturn(Optional.of(bug));

        Bug result = bugService.getBugById(1L);

        assertNotNull(result);
        assertEquals("Login button not responding", result.getTitle());

        verify(bugRepository, times(1)).findById(1L);
    }

    @Test
    void getBugById_shouldThrowExceptionWhenBugNotFound() {

        when(bugRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> bugService.getBugById(1L)
        );

        assertEquals("Bug not found", exception.getMessage());
    }

    @Test
    void updateBug_shouldUpdateBugDetails() {

        Bug bug = new Bug();
        bug.setTitle("Old title");
        bug.setDescription("Old description");

        when(bugRepository.findById(1L))
                .thenReturn(Optional.of(bug));

        when(bugRepository.save(any(Bug.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Bug result = bugService.updateBug(
                1L,
                "Updated title",
                "Updated description",
                "Updated reproduction steps",
                "Expected behavior",
                "Actual behavior",
                "HIGH",
                "MEDIUM"
        );

        assertEquals("Updated title", result.getTitle());
        assertEquals("Updated description", result.getDescription());
        assertEquals("HIGH", result.getSeverity());
        assertEquals("MEDIUM", result.getPriority());

        verify(bugRepository, times(1)).save(bug);
    }

    @Test
    void updateBugStatus_shouldUpdateStatus() {

        Bug bug = new Bug();
        bug.setTitle("Login button not responding");
        bug.setStatus("OPEN");

        when(bugRepository.findById(1L))
                .thenReturn(Optional.of(bug));

        when(bugRepository.save(any(Bug.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        Bug result = bugService.updateBugStatus(1L, "IN_PROGRESS");

        assertEquals("IN_PROGRESS", result.getStatus());

        verify(bugRepository, times(1)).save(bug);
    }

    @Test
    void deleteBug_shouldDeleteExistingBug() {

        Bug bug = new Bug();
        bug.setTitle("Login button not responding");

        when(bugRepository.findById(1L))
                .thenReturn(Optional.of(bug));

        bugService.deleteBug(1L);

        verify(bugRepository, times(1)).delete(bug);
    }

    @Test
    void updateBug_shouldThrowExceptionWhenBugNotFound() {

        when(bugRepository.findById(1L))
                .thenReturn(Optional.empty());

        RuntimeException exception = assertThrows(
                RuntimeException.class,
                () -> bugService.updateBug(
                        1L,
                        "Updated title",
                        "Updated description",
                        "Updated steps",
                        "Expected result",
                        "Actual result",
                        "HIGH",
                        "MEDIUM"
                )
        );

        assertEquals("Bug not found", exception.getMessage());

        verify(bugRepository, never()).save(any(Bug.class));
    }
}
