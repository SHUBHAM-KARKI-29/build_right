package build_right_backend.controller;

import build_right_backend.dto.CreateBugRequest;
import build_right_backend.entity.Bug;
import build_right_backend.service.BugService;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bugs")
public class BugController {

    private final BugService bugService;

    public BugController(BugService bugService) {
        this.bugService = bugService;
    }

    @PostMapping("/project/{projectId}")
    @ResponseStatus(HttpStatus.CREATED)
    public Bug createBug(
            @PathVariable Long projectId,
            @Valid @RequestBody CreateBugRequest request) {

        return bugService.createBug(
                projectId,
                request.getTitle(),
                request.getDescription(),
                request.getReproductionSteps(),
                request.getExpectedResult(),
                request.getActualResult(),
                request.getSeverity(),
                request.getPriority()
        );
    }

    @GetMapping("/project/{projectId}")
    public List<Bug> getBugs(@PathVariable Long projectId) {
        return bugService.getBugsByProject(projectId);
    }

    @GetMapping("/{bugId}")
    public Bug getBug(@PathVariable Long bugId) {
        return bugService.getBugById(bugId);
    }

    @PatchMapping("/{bugId}/status")
    public Bug updateBugStatus(
            @PathVariable Long bugId,
            @RequestParam String status) {

        return bugService.updateBugStatus(bugId, status);
    }

    @PutMapping("/{bugId}")
    public Bug updateBug(
            @PathVariable Long bugId,
            @Valid @RequestBody CreateBugRequest request) {

        return bugService.updateBug(
                bugId,
                request.getTitle(),
                request.getDescription(),
                request.getReproductionSteps(),
                request.getExpectedResult(),
                request.getActualResult(),
                request.getSeverity(),
                request.getPriority()
        );
    }

    @DeleteMapping("/{bugId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBug(@PathVariable Long bugId) {
        bugService.deleteBug(bugId);
    }
}
