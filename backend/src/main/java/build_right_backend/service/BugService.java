package build_right_backend.service;

import build_right_backend.exception.ResourceNotFoundException;
import build_right_backend.entity.Bug;
import build_right_backend.entity.Project;
import build_right_backend.repository.BugRepository;
import build_right_backend.repository.ProjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BugService {

    private final BugRepository bugRepository;
    private final ProjectRepository projectRepository;

    public BugService(
            BugRepository bugRepository,
            ProjectRepository projectRepository) {
        this.bugRepository = bugRepository;
        this.projectRepository = projectRepository;
    }

    public Bug createBug(
            Long projectId,
            String title,
            String description,
            String reproductionSteps,
            String expectedResult,
            String actualResult,
            String severity,
            String priority) {

        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        Bug bug = new Bug();
        bug.setTitle(title);
        bug.setDescription(description);
        bug.setReproductionSteps(reproductionSteps);
        bug.setExpectedResult(expectedResult);
        bug.setActualResult(actualResult);
        bug.setSeverity(severity);
        bug.setPriority(priority);
        bug.setProject(project);

        return bugRepository.save(bug);
    }

    public List<Bug> getBugsByProject(Long projectId) {
        return bugRepository.findByProjectId(projectId);
    }

    public Bug getBugById(Long bugId) {
        return bugRepository.findById(bugId)
                .orElseThrow(() -> new ResourceNotFoundException("Bug not found"));
    }

    public Bug updateBug(
            Long bugId,
            String title,
            String description,
            String reproductionSteps,
            String expectedResult,
            String actualResult,
            String severity,
            String priority) {

        Bug bug = getBugById(bugId);

        bug.setTitle(title);
        bug.setDescription(description);
        bug.setReproductionSteps(reproductionSteps);
        bug.setExpectedResult(expectedResult);
        bug.setActualResult(actualResult);
        bug.setSeverity(severity);
        bug.setPriority(priority);

        return bugRepository.save(bug);
    }

    public Bug updateBugStatus(Long bugId, String status) {
        Bug bug = getBugById(bugId);
        bug.setStatus(status);

        return bugRepository.save(bug);
    }

    public void deleteBug(Long bugId) {
        Bug bug = getBugById(bugId);
        bugRepository.delete(bug);
    }
}

