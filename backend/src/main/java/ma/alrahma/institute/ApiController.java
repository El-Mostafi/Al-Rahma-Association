package ma.alrahma.institute;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
class ApiController {

    @GetMapping("/api/v1")
    ApiInfo index(@Value("${spring.application.name}") String name) {
        return new ApiInfo(name, "v1");
    }

    record ApiInfo(String service, String version) {}
}
